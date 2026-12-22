import { IconMenu2 } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav } from "@/lib/site";
import { Logo } from "./logo";
import { WhatsAppButton } from "./whatsapp-button";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-navy">
      <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#inicio" aria-label="Brasil & Bello Advocacia, início">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden gap-7 whitespace-nowrap xl:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-[0.9375rem] text-white/80 underline-offset-8 transition-colors hover:text-gold hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <WhatsAppButton className="hidden h-10 px-4 text-sm xl:inline-flex">
          Falar com um advogado
        </WhatsAppButton>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              aria-label="Abrir menu"
              className="size-11 text-white hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white xl:hidden [&_svg:not([class*='size-'])]:size-6"
            >
              <IconMenu2 aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-white/10 p-6 pt-16 **:data-[slot=sheet-close]:hover:bg-white/10 **:data-[slot=sheet-close]:hover:text-white">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Seções do site
            </SheetDescription>
            <nav aria-label="Menu" className="flex flex-col">
              {nav.map((item) => (
                <SheetClose asChild key={item.href}>
                  <a
                    href={item.href}
                    className="wide border-b border-white/10 py-4 text-xl font-medium"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <WhatsAppButton className="mt-4" />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
