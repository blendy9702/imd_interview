import Image from "next/image";

type LogoProps = {
  tone?: "ink" | "cream";
  className?: string;
  preload?: boolean;
};

export function Logo({ tone = "ink", className = "h-12 w-auto", preload = false }: LogoProps) {
  return (
    <Image
      src={tone === "cream" ? "/logo-cream.png" : "/logo-ink.png"}
      alt="IMD STUDIO 로고"
      width={529}
      height={909}
      preload={preload}
      className={`object-contain ${className}`}
    />
  );
}
