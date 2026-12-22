import { IconArrowUpRight, IconStarFilled } from "@tabler/icons-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { reviews, site } from "@/lib/site";

function Stars({ className }: { className: string }) {
  return (
    <div
      role="img"
      aria-label="5 de 5 estrelas"
      className="flex gap-1 text-[#b98a34]"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <IconStarFilled key={i} aria-hidden className={className} />
      ))}
    </div>
  );
}

function Person({ author, photo }: { author: string; photo: string }) {
  return (
    <div className="flex items-center gap-4">
      <Avatar className="size-10">
        <AvatarImage src={photo} alt="" />
        <AvatarFallback className="bg-navy font-semibold text-gold">
          {author[0]}
        </AvatarFallback>
      </Avatar>
      <div>
        <p className="text-lg leading-snug font-semibold">{author}</p>
        <p className="text-muted-foreground">Avaliação no Google</p>
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="avaliacoes" className="bg-card px-5 py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-[82rem]">
        <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <div>
            <h2 className="text-lg font-semibold">
              O que os clientes dizem no Google
            </h2>
            <p className="wide mt-4 text-[clamp(5.5rem,10vw,9rem)] leading-[0.85] font-semibold">
              {reviews.rating}
            </p>
            <div className="mt-6">
              <Stars className="size-6" />
            </div>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 py-1 text-lg font-semibold text-gold-deep underline underline-offset-4"
            >
              Ler as {reviews.count} avaliações
              <IconArrowUpRight aria-hidden className="size-5" />
            </a>
          </div>

          <figure className="self-center">
            <blockquote className="wide text-[clamp(1.75rem,3.8vw,3.75rem)] leading-[1.1] font-semibold text-balance">
              “{reviews.featured.text}”
            </blockquote>
            <figcaption className="mt-8">
              <Person {...reviews.featured} />
            </figcaption>
          </figure>
        </div>

        <Carousel
          opts={{ align: "start" }}
          aria-label="Avaliações de clientes"
          className="mt-16 lg:mt-24"
        >
          <CarouselContent className="-ml-4 md:-ml-5">
            {reviews.items.map((review) => (
              <CarouselItem
                key={review.author}
                className="basis-[86%] pl-4 sm:basis-1/2 md:pl-5 lg:basis-1/3"
              >
                <article className="flex h-full flex-col gap-6 rounded-md border bg-background p-6 md:p-8">
                  <Stars className="size-5" />
                  <p className="grow text-lg leading-relaxed">
                    {review.text ? `“${review.text}”` : review.summary}
                  </p>
                  <Person {...review} />
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex gap-3">
            <CarouselPrevious className="static my-0 size-12 [&_svg:not([class*='size-'])]:size-6" />
            <CarouselNext className="static my-0 size-12 [&_svg:not([class*='size-'])]:size-6" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
