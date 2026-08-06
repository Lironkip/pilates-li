import SectionHeading from "@/components/SectionHeading";
import OfferRow from "@/components/OfferRow";
import { siteContent } from "@/content";

export default function Offerings() {
  const offerings = siteContent.offerings;

  return (
    <section id="offerings" className="bg-bg py-20 sm:py-28">
      <div className="container-boutique flex flex-col gap-16">
        <SectionHeading title={offerings.title} align="center" />

        <div className="flex flex-col gap-16 sm:gap-20">
          {offerings.items.map((item, index) => (
            <OfferRow
              key={item.title}
              title={item.title}
              blurb={item.blurb}
              image={item.image}
              imageAlt={item.imageAlt}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
