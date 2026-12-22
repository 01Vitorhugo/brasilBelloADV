import Image from "next/image";
import { images } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Recorta só o monograma (143×167 px) da imagem do logotipo original. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative block aspect-[143/167] overflow-hidden", className)}
    >
      <Image
        src={images.logo}
        alt=""
        width={644}
        height={336}
        unoptimized
        loading="eager"
        className="absolute top-0 left-[-174.8%] w-[450.3%] max-w-none"
      />
    </span>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3 text-white">
      <Monogram className="w-8" />
      <span className="leading-none">
        <span className="wide block text-base font-semibold tracking-wide whitespace-nowrap">
          Brasil &amp; Bello
        </span>
        <span className="mt-1 block text-xs text-white/70">Advocacia</span>
      </span>
    </span>
  );
}
