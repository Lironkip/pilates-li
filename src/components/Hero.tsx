import HeroVideo from "@/components/HeroVideo";
import { siteContent } from "@/content";

export default function Hero() {
  const hero = siteContent.hero;
  const whatsapp = siteContent.whatsapp;
  const whatsappHref = `https://wa.me/${whatsapp.phoneNumber}?text=${encodeURIComponent(whatsapp.message)}`;

  return (
    <section id="hero" className="relative flex min-h-[85vh] items-end overflow-hidden bg-bg-inverse sm:min-h-[90vh]">
      <div className="absolute inset-0">
        <HeroVideo src="/video/hero.mp4" poster="/video/hero-poster.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-inverse via-bg-inverse/70 to-bg-inverse/20" />
      </div>

      <div className="container-boutique relative z-10 flex flex-col gap-6 pb-16 pt-32 text-fg-inverse sm:pb-20 md:pb-24">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
          {hero.eyebrow}
        </span>
        <h1 className="font-heading max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
          {hero.headline}
        </h1>
        <p className="max-w-xl text-base text-muted-inverse sm:text-lg">{hero.subheadline}</p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <a
            href={hero.ctaPrimaryHref}
            className="rounded-full bg-accent px-7 py-3.5 text-center text-sm font-bold text-accent-fg transition-transform hover:scale-105 sm:text-base"
          >
            {hero.ctaPrimaryLabel}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-fg-inverse/30 px-7 py-3.5 text-center text-sm font-bold text-fg-inverse transition-colors hover:border-fg-inverse sm:text-base"
          >
            {hero.ctaSecondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
