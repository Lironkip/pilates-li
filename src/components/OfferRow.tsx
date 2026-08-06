import Image from "next/image";

type OfferRowProps = {
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

export default function OfferRow({ title, blurb, image, imageAlt, reverse = false }: OfferRowProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className={`flex flex-col gap-3 ${reverse ? "lg:order-1" : ""}`}>
        <h3 className="font-heading text-2xl font-extrabold sm:text-3xl">{title}</h3>
        <p className="text-base text-muted sm:text-lg">{blurb}</p>
      </div>
    </div>
  );
}
