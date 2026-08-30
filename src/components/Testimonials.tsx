"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import { siteContent } from "@/content";

const SCROLL_AMOUNT = 320;

export default function Testimonials() {
  const testimonials = siteContent.testimonials;
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollBy = (amount: number) => {
    rowRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="bg-bg py-20 sm:py-28">
      <div className="flex flex-col gap-10">
        <div className="container-boutique flex items-center justify-between gap-4">
          <SectionHeading title={testimonials.title} />
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(SCROLL_AMOUNT)}
              aria-label="הקודם"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(-SCROLL_AMOUNT)}
              aria-label="הבא"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[80rem]">
          <div
            ref={rowRef}
            className="scrollbar-none flex min-w-0 gap-5 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory]"
          >
            <div className="w-5 shrink-0 md:w-8" aria-hidden="true" />
            {testimonials.items.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
            <div className="w-5 shrink-0 md:w-8" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
