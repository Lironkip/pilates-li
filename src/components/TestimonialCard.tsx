import { Quote } from "lucide-react";
import PlaceholderImage from "@/components/PlaceholderImage";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  seed: string;
};

export default function TestimonialCard({ quote, name, role, seed }: TestimonialCardProps) {
  return (
    <div className="flex w-[280px] shrink-0 snap-start flex-col gap-5 rounded-3xl border border-border bg-bg-elevated p-6 sm:w-[380px]">
      <Quote className="text-accent" size={28} />
      <p className="text-base leading-relaxed text-fg">{quote}</p>
      <div className="mt-auto flex items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-full">
          <PlaceholderImage seed={seed} alt={`תמונת פרופיל של ${name}`} sizes="48px" />
        </div>
        <div className="flex flex-col">
          <span className="font-heading text-sm font-bold">{name}</span>
          <span className="text-xs text-muted">{role}</span>
        </div>
      </div>
    </div>
  );
}
