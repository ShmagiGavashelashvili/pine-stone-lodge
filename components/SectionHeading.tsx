interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, intro, align = "center" }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${alignment}`}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-clay">{eyebrow}</p>
      <h2 className="font-serif text-4xl text-pine md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-ink/70">{intro}</p>}
    </div>
  );
}
