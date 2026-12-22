import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconMail,
} from "@tabler/icons-react";
import { partners, site } from "@/lib/site";
import { Logo } from "./logo";
import { WhatsAppButton } from "./whatsapp-button";

const links = [
  { href: site.instagram, label: "Instagram", icon: IconBrandInstagram },
  { href: site.facebook, label: "Facebook", icon: IconBrandFacebook },
  { href: `mailto:${site.email}`, label: site.email, icon: IconMail },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* As três barras do monograma, em escala de fachada */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-[42%] lg:block"
      >
        <div className="clip-bar absolute inset-y-0 left-0 w-[60%] bg-navy-soft" />
        <div className="clip-bar bg-metal absolute inset-y-0 left-[37%] w-[60%]" />
        <div className="absolute inset-y-0 right-0 w-[26%] bg-navy-soft [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>
      <div className="relative mx-auto max-w-[90rem] px-5 md:px-10">
        <div className="py-20 lg:max-w-[56%] lg:py-32">
          <h2 className="wide max-w-[15ch] text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.04] font-semibold">
            Conte o que aconteceu. A gente diz o próximo passo.
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <WhatsAppButton>Chamar no WhatsApp</WhatsAppButton>
            <span className="text-lg text-white/85">{site.phone}</span>
          </div>
        </div>
        <div className="flex flex-col gap-8 border-t border-white/20 py-10 lg:max-w-[52%]">
          <Logo />
          <ul className="flex flex-col gap-x-7 gap-y-2 sm:flex-row sm:flex-wrap">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-1.5 text-white/85 underline-offset-4 hover:text-gold hover:underline"
                >
                  <Icon aria-hidden className="size-5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-white/70">
            {partners.map((p) => `${p.fullName}, ${p.oab}`).join(". ")}.
            Conteúdo de caráter informativo.
          </p>
        </div>
      </div>
    </footer>
  );
}
