import Image from "next/image";
import Link from "next/link";

/** Official UUO logo, unmodified (640px copy of the original; ratio 1836:608). */
export function Logo({ height = 36, priority = false }: { height?: number; priority?: boolean }) {
  const width = Math.round((height * 1836) / 608);
  return (
    <Link href="/" aria-label="UUO Innovation — home" className="inline-block">
      <Image
        src="/logos/uuo-logo-480.png"
        unoptimized
        alt="UUO Innovation"
        width={width}
        height={height}
        priority={priority}
        style={{ width, height }}
      />
    </Link>
  );
}
