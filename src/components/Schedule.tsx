import Image from "next/image";
import { siteContent } from "@/content";

export default function Schedule() {
  const schedule = siteContent.schedule;

  return (
    <section id="schedule" className="bg-bg-inverse py-20 text-fg-inverse sm:py-28">
      <div className="container-boutique flex flex-col items-center">
        <div className="relative aspect-square w-full max-w-xl overflow-hidden rounded-3xl">
          <Image
            src={schedule.image}
            alt={schedule.imageAlt}
            fill
            sizes="(min-width: 768px) 36rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
