import { commitments } from "@/lib/site";

export function Commitment() {
  return (
    <section
      id="compromisso"
      className="bg-gold px-5 py-20 text-navy md:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-[82rem] gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <h2 className="wide text-[clamp(2.1rem,4.8vw,4.75rem)] leading-[1.02] font-semibold lg:sticky lg:top-32 lg:self-start">
          Se o caso não tem fundamento, você fica sabendo antes.
        </h2>
        <ul className="border-t-2 border-navy">
          {commitments.map((item) => (
            <li key={item.title} className="border-b border-navy/30 py-7">
              <h3 className="wide text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 max-w-[34rem] text-lg leading-relaxed text-navy/85">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
