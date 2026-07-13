import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { About } from "@/components/about";
import { Directions } from "@/components/directions";
import { Program } from "@/components/program";
import { Speakers } from "@/components/speakers";
import { Partners } from "@/components/partners";
import { Participants } from "@/components/participants";
import { CtaBanner } from "@/components/cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Stats />
        <About />
        <Directions />
        <Program />
        <Speakers />
        <Partners />
        <Participants />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  );
}
