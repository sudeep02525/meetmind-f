import Image from "next/image";

export default function BrandLogo({
  height = 30,
  variant = "light",
  withTagline = false,
  priority = false,
  className = "",
}) {
  const src =
    variant === "dark"
      ? withTagline
        ? "/verbexa-logo-full-dark.png"
        : "/verbexa-logo-dark.png"
      : "/verbexa-logo.png";

  const naturalHeight = variant === "dark" && withTagline ? 296 : 160;
  const naturalWidth = 932;

  return (
    <Image
      src={src}
      alt="Verbexa"
      width={naturalWidth}
      height={naturalHeight}
      priority={priority}
      style={{ height: `${height}px`, width: "auto" }}
      className={`shrink-0 object-contain select-none ${className}`}
    />
  );
}
