import type { Product } from "./products";

const SHEET_ID =
  process.env.GOOGLE_SHEET_ID ??
  "11FbAiEL1tgDHSFYxAiSlRL3egDhsoPpbe4M4GrqgBVg";
const SHEET_GID = process.env.GOOGLE_SHEET_GID ?? "0";
const SHEET_RANGE = process.env.GOOGLE_SHEET_RANGE ?? "Sheet1!A1:Z1000";
const API_KEY = process.env.GOOGLE_SHEETS_API_KEY;

type SheetCategory = "mekhela-sador" | "kurti" | "seleng";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseList(value: string): string[] {
  if (!value?.trim()) return [];
  return value
    .split(/[|;]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseBoolean(value: string, defaultValue = false): boolean {
  const v = value?.trim().toLowerCase();
  if (!v) return defaultValue;
  return ["yes", "y", "true", "1", "featured"].includes(v);
}

function normalizeCategory(raw: string): SheetCategory | null {
  const normalized = raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/_/g, "-");

  const aliases: Record<string, SheetCategory> = {
    "mekhela-sador": "mekhela-sador",
    mekhela: "mekhela-sador",
    "mekhela-sador-set": "mekhela-sador",
    kurti: "kurti",
    kurtis: "kurti",
    seleng: "seleng",
    celeng: "seleng",
  };

  return aliases[normalized] ?? null;
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (char === "\n" || (char === "\r" && text[i + 1] === "\n")) {
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = "";
      if (char === "\r") i++;
    } else {
      cell += char;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some((c) => c.length > 0)) rows.push(row);
  }

  return rows;
}

function headerIndex(headers: string[]): Record<string, number> {
  const map: Record<string, number> = {};
  headers.forEach((h, i) => {
    map[h.toLowerCase().trim().replace(/\s+/g, "_")] = i;
  });
  return map;
}

function getCell(row: string[], idx: Record<string, number>, key: string): string {
  const i = idx[key];
  return i === undefined ? "" : (row[i] ?? "").trim();
}

function rowsToProducts(rows: string[][]): Product[] {
  if (rows.length < 2) return [];

  const [headerRow, ...dataRows] = rows;
  const idx = headerIndex(headerRow);
  const products: Product[] = [];

  for (const row of dataRows) {
    const name = getCell(row, idx, "name");
    if (!name) continue;

    const activeRaw = getCell(row, idx, "active");
    if (activeRaw && ["no", "n", "false", "0", "inactive", "hidden"].includes(activeRaw.toLowerCase())) {
      continue;
    }

    const category = normalizeCategory(getCell(row, idx, "category"));
    if (!category) continue;

    const price = Number.parseFloat(getCell(row, idx, "price").replace(/[^\d.]/g, ""));
    if (Number.isNaN(price) || price <= 0) continue;

    const image = getCell(row, idx, "image");
    if (!image) continue;

    const id = getCell(row, idx, "id") || String(products.length + 1);
    const slug = getCell(row, idx, "slug") || slugify(name);

    products.push({
      id,
      slug,
      name,
      category,
      price,
      description: getCell(row, idx, "description") || name,
      fabric: getCell(row, idx, "fabric") || "—",
      colors: parseList(getCell(row, idx, "colors")),
      sizes: parseList(getCell(row, idx, "sizes")),
      image,
      featured: parseBoolean(getCell(row, idx, "featured")),
    });
  }

  return products;
}

async function fetchViaCsvExport(): Promise<Product[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
  const res = await fetch(url, { next: { revalidate: 60 } });

  if (!res.ok) {
    throw new Error(`CSV export failed (${res.status}). Is the sheet shared publicly?`);
  }

  const text = await res.text();
  if (text.includes("<!DOCTYPE html") || text.toLowerCase().includes("sign in")) {
    throw new Error("Sheet requires sign-in. Set sharing to 'Anyone with the link' → Viewer.");
  }

  return rowsToProducts(parseCsv(text));
}

async function fetchViaApi(): Promise<Product[]> {
  if (!API_KEY) throw new Error("GOOGLE_SHEETS_API_KEY not set");

  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(SHEET_RANGE)}`
  );
  url.searchParams.set("key", API_KEY);

  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Sheets API error (${res.status}): ${err.slice(0, 200)}`);
  }

  const data = (await res.json()) as { values?: string[][] };
  return rowsToProducts(data.values ?? []);
}

export async function fetchProductsFromGoogleSheet(): Promise<Product[]> {
  if (API_KEY) {
    try {
      const products = await fetchViaApi();
      if (products.length > 0) return products;
    } catch (e) {
      console.warn("[products] Sheets API failed, trying CSV export:", e);
    }
  }

  return fetchViaCsvExport();
}

export function getSheetConfig() {
  return {
    sheetId: SHEET_ID,
    gid: SHEET_GID,
    range: SHEET_RANGE,
    hasApiKey: Boolean(API_KEY),
  };
}

