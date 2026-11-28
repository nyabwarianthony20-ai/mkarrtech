import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";

type LogoProps = {
  className?: string;
  variant?: "light" | "dark";
  href?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: "h-8 w-8", word: "text-base", tag: "text-[10px]" },
  md: { mark: "h-10 w-10", word: "text-xl", tag: "text-[11px]" },
  lg: { mark: "h-14 w-14", word: "text-2xl", tag: "text-xs" },
};

export function Logo({ className, variant = "dark", href = "/", size = "md" }: LogoProps) {
  const textColor = variant === "dark" ? "text-foreground" : "text-white";
  const tagColor = variant === "dark" ? "text-slate" : "text-white/70";
  const s = sizes[size];

  return (
    <Link href={href} className={cn("group flex items-center gap-3", className)}>
      <LogoMark variant={variant === "dark" ? "dark" : "light"} className={cn(s.mark, "shrink-0")} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-extrabold tracking-tight", s.word, textColor)}>
          MKARR<span className="text-electric">TECH</span>
        </span>
        <span className={cn("mt-0.5 font-medium uppercase tracking-[0.18em]", s.tag, tagColor)}>
          Smart Technology
        </span>
      </span>
    </Link>
  );
}
