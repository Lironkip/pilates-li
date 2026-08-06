import { Clock, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/content";

export default function Contact() {
  const contact = siteContent.contact;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const whatsappHref = `https://wa.me/${siteContent.whatsapp.phoneNumber}?text=${encodeURIComponent(siteContent.whatsapp.message)}`;

  return (
    <section id="contact" className="bg-bg-elevated py-20 sm:py-28">
      <div className="container-boutique grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              {contact.title}
            </h2>
            <p className="text-base text-muted sm:text-lg">{contact.subtitle}</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-accent" size={20} />
              <span className="text-sm sm:text-base">{contact.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 shrink-0 text-accent" size={20} />
              <a href={`tel:${contact.phone}`} className="text-sm sm:text-base">
                {contact.phone}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 shrink-0 text-accent" size={20} />
              <div className="flex flex-col text-sm sm:text-base">
                {contact.hours.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-full bg-fg px-6 py-3.5 text-sm font-bold text-bg transition-transform hover:scale-105"
          >
            {contact.ctaLabel}
          </a>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
          <iframe
            src={mapSrc}
            title="מיקום הסטודיו על המפה"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
