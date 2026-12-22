import { Commitment } from "@/components/site/commitment";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Office } from "@/components/site/office";
import { Partners } from "@/components/site/partners";
import { Practice } from "@/components/site/practice";
import { Reviews } from "@/components/site/reviews";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Practice />
        <Commitment />
        <Partners />
        <Reviews />
        <Office />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
