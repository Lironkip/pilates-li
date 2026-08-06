type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  inverse?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "items-start text-start"
      }`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            inverse ? "text-accent" : "text-muted"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-base sm:text-lg ${
            inverse ? "text-muted-inverse" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
