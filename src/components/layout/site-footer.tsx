import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { footerNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X",
  facebook: "Facebook",
};

export function SiteFooter() {
  const socials = (Object.keys(siteConfig.social) as (keyof typeof siteConfig.social)[]).filter(
    (key) => siteConfig.social[key],
  );

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo variant="white" />
          <p className="mt-3 text-sm font-medium text-cyan">{siteConfig.slogan}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{siteConfig.description}</p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan hover:text-white"
          >
            <Mail className="size-4" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
          {siteConfig.contact.phone ? (
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
              className="mt-2 flex items-center gap-2 text-sm text-white/70 hover:text-white"
            >
              <Phone className="size-4" aria-hidden="true" />
              {siteConfig.contact.phone}
            </a>
          ) : null}
          {siteConfig.contact.address ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
              <MapPin className="size-4" aria-hidden="true" />
              {siteConfig.contact.address}
            </p>
          ) : null}
          {socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
              {socials.map((key) => (
                <li key={key}>
                  <a
                    href={siteConfig.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {socialLabels[key]}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerNav.map((section) => (
            <div key={section.title}>
              <h2 className="text-sm font-semibold text-white">{section.title}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
