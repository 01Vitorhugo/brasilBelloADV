import Image from "next/image";
import { IconMapPin, IconShieldCheck } from "@tabler/icons-react";
import { images, site } from "@/lib/site";

const photos = [
  { src: images.recepcao, alt: "Recepção com balcão de madeira e estações de atendimento", className: "col-span-2 aspect-[4/3] md:col-span-1 md:aspect-[4/5]" },
  { src: images.reuniao, alt: "Sala de reunião com mesa para quatro pessoas e tela", className: "aspect-[4/5]" },
  { src: images.espera, alt: "Área de espera com sofá e quadro de leão", className: "aspect-[4/5]" },
];

export function Office() {
  return (
    <section id="escritorio" className="px-5 py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-[82rem]">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-24">
          <h2 className="wide max-w-[17ch] text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.08] font-semibold">
            Venha conversar com a gente, ou ligue a câmera.
          </h2>
          <address className="text-lg leading-relaxed not-italic">
            {site.address.street}
            <br />
            {site.address.building}
            <br />
            {site.address.city}
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-fit items-center gap-2 py-1 font-semibold text-gold-deep underline underline-offset-4"
            >
              <IconMapPin aria-hidden className="size-5" />
              Abrir no Google Maps
            </a>
          </address>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:mt-16">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-md bg-muted ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <iframe
          src={site.mapEmbed}
          title={`Mapa: ${site.address.street}, ${site.address.city}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="mt-3 h-[24rem] w-full rounded-md border-0 bg-muted md:mt-5 lg:h-[30rem]"
        />

        <aside className="mt-12 flex flex-col gap-5 rounded-md bg-navy p-6 text-white md:flex-row md:items-center md:gap-8 md:p-10 lg:mt-16">
          <IconShieldCheck
            aria-hidden
            stroke={1.5}
            className="size-12 shrink-0 text-gold"
          />
          <div>
            <h3 className="wide text-xl font-semibold md:text-2xl">
              Recebeu mensagem em nome do escritório? Confirme antes.
            </h3>
            <p className="mt-2 max-w-[48rem] text-lg leading-relaxed text-white/85">
              Golpistas têm usado o nome da Brasil &amp; Bello em outros números.
              Nosso WhatsApp é o{" "}
              <strong className="font-semibold whitespace-nowrap text-gold">
                {site.phone}
              </strong>
              . Na dúvida, não pague nada e fale com a gente por ele.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
