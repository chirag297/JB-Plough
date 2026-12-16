import { reveal } from "@/lib/reveal";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  body,
  as: Tag = "h2",
  tone = "dark",
  className = "",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  const size =
    Tag === "h1"
      ? "text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]"
      : "text-[1.9rem] leading-[1.12] sm:text-4xl lg:text-[2.6rem]";
  return (
    <div className={`max-w-3xl ${className}`} {...reveal("up")}>
      {eyebrow && <p className={`eyebrow ${tone === "light" ? "!text-orange" : ""}`}>{eyebrow}</p>}
      <Tag id={id} className={`mt-4 font-semibold tracking-[-0.01em] ${size} ${tone === "light" ? "!text-white" : ""}`}>
        {title}
      </Tag>
      {body && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === "light" ? "text-white/75" : "text-muted"}`}>{body}</p>
      )}
    </div>
  );
}
