import Image from "next/image";
import clsx from "clsx";

// Full "Liyu Outfit" lockup (designer-supplied logo).
// tone="dark"  -> teal/gold logo, for light backgrounds
// tone="light" -> cream/gold logo, for dark backgrounds
const LOGO_SRC = {
  dark: "/images/logo-full.png",
  light: "/images/logo-full-light.png",
} as const;

const LOGO_ASPECT = 1400 / 550; // 2.545

const HEIGHTS = {
  sm: 34,
  md: 42,
  lg: 64,
} as const;

export function Brand({
  tone = "dark",
  size = "sm",
  className,
}: {
  tone?: "dark" | "light";
  size?: keyof typeof HEIGHTS;
  className?: string;
}) {
  const height = HEIGHTS[size];

  return (
    <Image
      src={LOGO_SRC[tone]}
      alt="Liyu Outfit"
      width={Math.round(height * LOGO_ASPECT)}
      height={height}
      priority
      className={clsx("w-auto object-contain", className)}
      style={{ height }}
    />
  );
}
