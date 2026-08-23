"use client";

import { siteContent } from "@/content";

export default function LeadForm() {
  const leadForm = siteContent.leadForm;
  const whatsapp = siteContent.whatsapp;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name") as string;
    const phone = data.get("phone") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const lines = [
      "פנייה חדשה מהאתר:",
      `שם: ${name}`,
      `טלפון: ${phone}`,
      `אימייל: ${email}`,
      message ? `הודעה: ${message}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${whatsapp.phoneNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
  };

  return (
    <section id="lead-form" className="bg-accent py-20 text-accent-fg sm:py-28">
      <div className="container-boutique flex flex-col items-center gap-8 text-center">
        <h2 className="font-heading text-3xl font-extrabold sm:text-4xl md:text-5xl">
          {leadForm.title}
        </h2>

        <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              required
              placeholder={leadForm.fields.name}
              className="w-full rounded-full border border-accent-fg/20 bg-accent-fg/5 px-5 py-3.5 text-sm text-accent-fg placeholder:text-accent-fg/60 focus:border-accent-fg focus:outline-none"
            />
            <input
              type="tel"
              name="phone"
              dir="rtl"
              required
              placeholder={leadForm.fields.phone}
              className="w-full rounded-full border border-accent-fg/20 bg-accent-fg/5 px-5 py-3.5 text-right text-sm text-accent-fg placeholder:text-accent-fg/60 focus:border-accent-fg focus:outline-none"
            />
          </div>
          <input
            type="email"
            name="email"
            required
            placeholder={leadForm.fields.email}
            className="w-full rounded-full border border-accent-fg/20 bg-accent-fg/5 px-5 py-3.5 text-sm text-accent-fg placeholder:text-accent-fg/60 focus:border-accent-fg focus:outline-none"
          />
          <textarea
            name="message"
            rows={3}
            placeholder={leadForm.fields.message}
            className="w-full rounded-3xl border border-accent-fg/20 bg-accent-fg/5 px-5 py-3.5 text-sm text-accent-fg placeholder:text-accent-fg/60 focus:border-accent-fg focus:outline-none"
          />

          <button
            type="submit"
            className="mt-2 rounded-full bg-accent-fg px-6 py-3.5 text-sm font-bold text-accent transition-transform hover:scale-105"
          >
            {leadForm.ctaLabel}
          </button>
        </form>

        <p className="text-xs text-accent-fg/70">{leadForm.disclaimer}</p>
      </div>
    </section>
  );
}
