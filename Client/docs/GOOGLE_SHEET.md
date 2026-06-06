# Google Sheet product catalog

Your inventory spreadsheet:

[House of Seleng products](https://docs.google.com/spreadsheets/d/11FbAiEL1tgDHSFYxAiSlRL3egDhsoPpbe4M4GrqgBVg/edit)

The site refreshes from this sheet about every **60 seconds**.

## Required columns (row 1 = headers)

| Column | Required | Example |
|--------|----------|---------|
| `name` | Yes | Paat Silk Mekhela Sador |
| `category` | Yes | `mekhela-sador`, `kurti`, or `seleng` |
| `price` | Yes | 8499 |
| `image` | Yes | `/products/photo.jpg` or full URL |
| `id` | No | 1 |
| `slug` | No | auto-generated from name if empty |
| `description` | No | Short paragraph |
| `fabric` | No | Assam Paat Silk |
| `colors` | No | Maroon & Gold \| Ivory & Green |
| `sizes` | No | S \| M \| L \| XL |
| `featured` | No | yes / no |
| `active` | No | yes (default) / no to hide row |

Use `|` or `;` to separate multiple colors or sizes.

## Make the sheet readable by the website

**Option A — simplest (no API key)**

1. Open the sheet → **Share**
2. **General access** → **Anyone with the link** → **Viewer**
3. Save

**Option B — Google Sheets API**

1. [Google Cloud Console](https://console.cloud.google.com/) → create project → enable **Google Sheets API**
2. Create an **API key** → restrict to Sheets API (recommended)
3. Copy `.env.example` to `.env.local` and set `GOOGLE_SHEETS_API_KEY=...`
4. Sheet must still be **Viewer** for anyone with the link (or public)

## Images in the sheet

- **Local:** upload to `public/products/` and use `/products/your-file.jpg`
- **Instagram / Drive:** paste the direct image URL in the `image` column
- For Google Drive links, use “Anyone with the link” and a direct image URL

## Env file

```bash
cp .env.example .env.local
```

Restart `npm run dev` after changing env vars.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Site shows old sample products | Sheet not public or wrong columns — check terminal logs |
| Sign-in page when fetching | Share sheet as Viewer (see above) |
| Empty shop | Ensure `name`, `category`, `price`, `image` are filled and `active` is not `no` |
