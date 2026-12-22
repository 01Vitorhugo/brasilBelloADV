import { partners } from "@/lib/site";
import { Monogram } from "./logo";

export function Partners() {
  return (
    <section
      id="socios"
      className="bg-navy px-5 py-20 text-white md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[82rem]">
        <h2 className="wide max-w-[16ch] text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.08] font-semibold">
          Duas trajetórias que viraram um escritório.
        </h2>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10 lg:mt-20 lg:gap-24">
          {partners.map((partner) => (
            <article key={partner.oab}>
              <h3 className="wide text-2xl leading-tight font-semibold">
                {partner.fullName}
              </h3>
              <p className="mt-2 text-gold">{partner.oab}</p>
              <dl className="mt-8 border-t border-white/20">
                {partner.path.map((step) => (
                  <div
                    key={step.when}
                    className="grid grid-cols-[6rem_1fr] gap-4 border-b border-white/20 py-5 lg:min-h-24"
                  >
                    <dt className="font-semibold text-gold">{step.when}</dt>
                    <dd className="leading-relaxed text-white/85">
                      {step.what}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* As duas linhas se encontram na fundação do escritório */}
        <svg
          aria-hidden
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          className="mt-4 hidden h-28 w-full md:block"
        >
          <path
            d="M230 0 L230 20 L490 120 M770 0 L770 20 L510 120"
            fill="none"
            stroke="#e6c566"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-14 flex flex-col items-center text-center md:mt-6">
          <Monogram className="w-20" />
          <p className="wide mt-6 text-3xl font-semibold">2023</p>
          <p className="mt-2 max-w-[30rem] text-lg leading-relaxed text-white/85">
            Depois de passarem pela mesma banca, Aldemir e Eder fundam a Brasil
            &amp; Bello Advocacia em Manaus.
          </p>
        </div>
      </div>
    </section>
  );
}
