import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { Difference } from "@/components/sections/difference";
import { Work } from "@/components/sections/work";
import { Offer } from "@/components/sections/offer";
import { Process } from "@/components/sections/process";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { CtaFinal } from "@/components/sections/cta-final";
import { Contact } from "@/components/sections/contact";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Difference />
        <Work />
        <Offer />
        <Process />
        <About />
        <Faq />
        <CtaFinal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
