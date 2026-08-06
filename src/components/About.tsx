import { siteContent } from "@/content";

export default function About() {
  const about = siteContent.about;

  return (
    <section id="about" className="bg-bg-elevated py-20 sm:py-28">
      <div className="container-boutique flex flex-col items-center gap-5 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
          {about.eyebrow}
        </span>
        <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
          {about.title}
        </h2>
        <div className="flex max-w-3xl flex-col gap-5">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base text-muted sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
