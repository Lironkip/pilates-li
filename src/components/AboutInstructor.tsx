import Image from "next/image";
import { siteContent } from "@/content";

export default function AboutInstructor() {
  const instructor = siteContent.instructor;

  return (
    <section id="instructor" className="bg-bg py-20 sm:py-28">
      <div className="container-boutique grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:order-2">
          <Image
            src={instructor.image}
            alt={instructor.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5 lg:order-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            {instructor.eyebrow}
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              {instructor.name}
            </h2>
            <span className="text-sm font-semibold text-accent sm:text-base">{instructor.role}</span>
          </div>
          {instructor.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base text-muted sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
