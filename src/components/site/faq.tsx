import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/site";

export function Faq() {
  return (
    <section id="duvidas" className="px-5 pb-20 md:px-10 lg:pb-32">
      <div className="mx-auto grid max-w-[82rem] gap-10 border-t pt-16 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:pt-24">
        <div>
          <h2 className="wide text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.08] font-semibold">
            Dúvidas que chegam toda semana
          </h2>
          <p className="mt-5 max-w-[24rem] text-lg leading-relaxed text-muted-foreground">
            Respostas gerais, para orientar. O seu caso merece uma análise
            própria.
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="0">
          {faq.map((item, index) => (
            <AccordionItem key={item.q} value={String(index)}>
              <AccordionTrigger className="gap-6 py-5 text-lg leading-snug font-semibold **:data-[slot=accordion-trigger-icon]:mt-0.5 **:data-[slot=accordion-trigger-icon]:size-6">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[42rem] pb-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
