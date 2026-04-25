import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { Difference } from "@/components/sections/difference";
import { Work } from "@/components/sections/work";
import { Offer } from "@/components/sections/offer";
import { Process } from "@/components/sections/process";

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
      </main>
    </>
  );
}
