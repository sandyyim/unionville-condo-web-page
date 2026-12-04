import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Deposits } from "@/components/sections/Deposits";
import { Facts } from "@/components/sections/Facts";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Incentives } from "@/components/sections/Incentives";
import { Location } from "@/components/sections/Location";
import { ModelSuite } from "@/components/sections/ModelSuite";
import { PhaseBar } from "@/components/sections/PhaseBar";
import { Register } from "@/components/sections/Register";
import { SitePlans } from "@/components/sections/SitePlans";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PhaseBar />
        <Facts />
        <ModelSuite />
        <Deposits />
        <Incentives />
        <About />
        <Gallery />
        <SitePlans />
        <Location />
        <Register />
      </main>
      <Footer />
    </>
  );
}
