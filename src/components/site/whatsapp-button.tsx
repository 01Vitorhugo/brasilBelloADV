import { IconBrandWhatsapp } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { site, whatsapp } from "@/lib/site";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  children = "Falar com um advogado",
  message = site.defaultMessage,
  className,
}: {
  children?: React.ReactNode;
  message?: string;
  className?: string;
}) {
  return (
    <Button
      asChild
      className={cn(
        "h-13 gap-2.5 px-6 text-base font-semibold hover:bg-[#f3df84] [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
    >
      <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
        <IconBrandWhatsapp aria-hidden />
        {children}
      </a>
    </Button>
  );
}
