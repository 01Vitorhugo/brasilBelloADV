import {
  IconArrowUpRight,
  IconBuilding,
  IconHelmet,
  IconStethoscope,
} from "@tabler/icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { audiences, whatsapp } from "@/lib/site";

const icons = {
  empresas: IconBuilding,
  saude: IconStethoscope,
  trabalhadores: IconHelmet,
};

export function Practice() {
  return (
    <section id="atuacao" className="px-5 py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-[82rem]">
        <h2 className="wide max-w-[18ch] text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.08] font-semibold">
          Primeiro, conte de que lado você está.
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
          Cada público tem uma lei, um prazo e um risco diferente. Escolha o seu
          e toque no assunto para já começar a conversa por ele.
        </p>

        <Tabs
          defaultValue="empresas"
          className="mt-12 flex-col gap-8 lg:mt-16 lg:grid lg:grid-cols-[22rem_1fr] lg:gap-20"
        >
          <TabsList className="flex h-auto! w-full flex-col items-stretch justify-start gap-2 self-start bg-transparent p-0">
            {audiences.map(({ id, label }) => {
              const Icon = icons[id];
              return (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="wide h-auto flex-none justify-start gap-4 border-border px-5 py-4 text-lg font-medium text-foreground after:hidden hover:border-navy data-active:border-navy data-active:bg-navy data-active:text-white lg:py-6 lg:text-xl [&_svg:not([class*='size-'])]:size-7 data-active:[&_svg]:text-gold"
                >
                  <Icon aria-hidden stroke={1.5} />
                  {label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {audiences.map(({ id, label, intro, services }) => (
            <TabsContent
              key={id}
              value={id}
              className="animate-in duration-300 fade-in-0 lg:min-h-[38rem]"
            >
              <p className="wide max-w-[30ch] text-xl leading-snug font-medium md:text-2xl">
                {intro}
              </p>
              <ul className="mt-8 border-t">
                {services.map((service) => (
                  <li key={service.title} className="border-b">
                    <a
                      href={whatsapp(
                        `Olá! Vim pelo site (${label}) e gostaria de falar sobre: ${service.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[17rem_1fr_auto]"
                    >
                      <span className="text-lg font-semibold underline-offset-4 group-hover:underline">
                        {service.title}
                      </span>
                      <span className="col-start-1 text-base leading-relaxed text-muted-foreground md:col-start-2">
                        {service.text}
                      </span>
                      <IconArrowUpRight
                        aria-hidden
                        className="col-start-2 row-span-2 row-start-1 size-6 text-gold-deep transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-start-3 md:row-span-1"
                      />
                      <span className="sr-only">(abre o WhatsApp)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
