import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import { siteContent } from "@/content";

export default function Testimonials() {
  const testimonials = siteContent.testimonials;

  return (
    <section id="testimonials" className="bg-bg py-20 sm:py-28">
      <div className="flex flex-col gap-10">
        <div className="container-boutique">
          <SectionHeading title={testimonials.title} />
        </div>

        <div className="mx-auto w-full max-w-[80rem]">
          <div className="scrollbar-none flex min-w-0 gap-5 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory]">
            <div className="w-5 shrink-0 md:w-8" aria-hidden="true" />
            {testimonials.items.map((item) => (
              <TestimonialCard key={item.seed} {...item} />
            ))}
            <div className="w-5 shrink-0 md:w-8" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
