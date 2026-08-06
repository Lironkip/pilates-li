import Image from "next/image";
import { siteContent } from "@/content";

type SocialIconProps = { className?: string };

function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2h-3.16V8.4c0-.93.26-1.56 1.6-1.56h1.7V3.98A22.7 22.7 0 0 0 14.24 3.8c-2.4 0-4.05 1.47-4.05 4.16v2.64H7.43v3.2h2.76V22h3.31Z" />
    </svg>
  );
}

function TiktokIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.5 2c.35 2.1 1.7 3.68 3.9 3.98v2.68a7.3 7.3 0 0 1-3.87-1.16v6.72a5.72 5.72 0 1 1-5.72-5.72c.2 0 .4.01.6.04v2.75a3 3 0 1 0 2.4 2.94V2h2.69Z" />
    </svg>
  );
}

function YoutubeIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.6 7.6a2.75 2.75 0 0 0-1.94-1.95C18.02 5.2 12 5.2 12 5.2s-6.02 0-7.66.45A2.75 2.75 0 0 0 2.4 7.6 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .4 4.4 2.75 2.75 0 0 0 1.94 1.95c1.64.45 7.66.45 7.66.45s6.02 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95c.28-1.45.4-2.92.4-4.4a28.7 28.7 0 0 0-.4-4.4ZM10 14.8V9.2l5 2.8-5 2.8Z" />
    </svg>
  );
}

const socialIconMap: Record<string, (props: SocialIconProps) => React.JSX.Element> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TiktokIcon,
  youtube: YoutubeIcon,
};

export default function Footer() {
  const footer = siteContent.footer;

  return (
    <footer className="border-t border-border-inverse bg-bg-inverse py-12 text-fg-inverse">
      <div className="container-boutique flex flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3">
            <Image
              src="/logo/studio-li-logo-light.png"
              alt={footer.logoText}
              width={553}
              height={243}
              className="h-9 w-auto self-start"
            />
            <p className="text-sm text-muted-inverse">{footer.address}</p>
          </div>

          <div className="flex items-center gap-3">
            {footer.social.map((social) => {
              const Icon = socialIconMap[social.name] ?? InstagramIcon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-inverse transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border-inverse pt-6">
          <p className="text-sm text-muted-inverse">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
