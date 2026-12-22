import Image from "next/image";
import { images, partners } from "@/lib/site";
import { WhatsAppButton } from "./whatsapp-button";

const bars = [
  { src: images.aldemir, partner: partners[0], left: "left-0", position: "object-[100%_50%]", motion: "animate-bar-down" },
  { src: images.eder, partner: partners[1], left: "left-[37%]", position: "object-[21%_50%]", motion: "animate-bar-up [animation-delay:120ms]" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy pt-18 text-white lg:h-svh lg:max-h-[62rem] lg:min-h-[42rem]"
    >
      <div className="relative z-10 mx-auto flex h-full max-w-[90rem] flex-col justify-center px-5 pt-14 pb-12 md:px-10 lg:py-10">
        <h1 className="wide max-w-[17ch] text-[clamp(2.1rem,3.9vw,4rem)] leading-[1.06] font-semibold">
          Proteção jurídica para quem emprega e para quem cuida.
        </h1>
        <p className="mt-7 max-w-[25rem] text-lg leading-relaxed text-white/80">
          Direito do Trabalho para empresas e defesa de médicos, clínicas e
          hospitais. Em Manaus, com atendimento online para todo o Brasil.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <WhatsAppButton />
          <a
            href="#atuacao"
            className="py-2 font-medium underline decoration-gold decoration-2 underline-offset-8 hover:text-gold"
          >
            Ver áreas de atuação
          </a>
        </div>
      </div>

      <div className="relative h-[112vw] max-h-[48rem] overflow-hidden lg:absolute lg:top-18 lg:right-0 lg:bottom-0 lg:h-auto lg:max-h-none lg:w-[54%]">
        {bars.map(({ src, partner, left, position, motion }) => (
          <figure
            key={src}
            className={`clip-bar absolute inset-y-0 w-[60%] ${left} ${motion}`}
          >
            <Image
              src={src}
              alt={partner.fullName}
              fill
              unoptimized
              loading="eager"
              sizes="(min-width: 1024px) 33vw, 60vw"
              className={`object-cover ${position}`}
            />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy to-transparent" />
            <figcaption className="absolute bottom-5 left-[9%] lg:bottom-9">
              <span className="block text-sm font-semibold lg:text-lg">
                {partner.name}
              </span>
              <span className="block text-xs text-white/80 lg:text-sm">
                {partner.oab}
              </span>
            </figcaption>
          </figure>
        ))}
        <div
          aria-hidden
          className="bg-metal animate-bar-up absolute inset-y-0 right-0 w-[26%] [animation-delay:240ms] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
        />
      </div>
    </section>
  );
}
