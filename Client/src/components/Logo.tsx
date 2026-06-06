import Image from "next/image";
import Link from "next/link";
import { brand } from "../lib/brand";

const sizes = {
  sm: { width: 120, height: 120, className: "h-14 w-auto sm:h-16" },
  md: { width: 200, height: 200, className: "h-24 w-auto sm:h-28" },
  lg: { width: 320, height: 320, className: "h-40 w-auto sm:h-52 md:h-60" },
} as const;

type LogoSize = keyof typeof sizes;

type Props = {
  size?: LogoSize;
  href?: string;
  className?: string;
  priority?: boolean;
  circular?: boolean;
};

export function Logo({
  size = "sm",
  href = "/",
  className = "",
  priority = false,
  circular = false,
}: Props) {
  const { width, height, className: sizeClass } = sizes[size];

  const circularClass =
    "h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ring-2 ring-maroon/15";
  const imageClass = circular
    ? `${circularClass} ${className}`
    : `${sizeClass} object-contain ${className}`;

  const image = (
    <Image
      src={brand.logo}
      alt={brand.logoAlt}
      width={width}
      height={height}
      className={imageClass}
      priority={priority}
    />
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      className={`inline-block shrink-0 transition-opacity hover:opacity-90 ${
        circular ? "overflow-hidden rounded-full" : ""
      }`}
    >
      {image}
    </Link>
  );
}
