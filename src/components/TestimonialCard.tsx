import { Quote } from "lucide-react";

type TestimonialCardProps = {
  quote: string;
  name: string;
};

export default function TestimonialCard({ quote, name }: TestimonialCardProps) {
  return (
    <div className="flex w-[280px] shrink-0 snap-start flex-col gap-5 rounded-3xl border border-border bg-bg-elevated p-6 sm:w-[380px]">
      <Quote className="text-accent" size={28} />
      <p className="text-base leading-relaxed text-fg">{quote}</p>
      <div className="mt-auto flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent">
          <span className="font-heading text-base font-bold text-accent-fg">{name.charAt(0)}</span>
        </div>
        <span className="font-heading text-sm font-bold">{name}</span>
      </div>
    </div>
  );
}
