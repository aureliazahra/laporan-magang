import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Biodata } from "@/components/sections/Biodata";
import { Dokumentasi } from "@/components/sections/Dokumentasi";
import { Hero } from "@/components/sections/Hero";
import { Iduka } from "@/components/sections/Iduka";
import { Pendahuluan } from "@/components/sections/Pendahuluan";
import { Penutupan } from "@/components/sections/Penutupan";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Biodata />
        <Iduka />
        <Pendahuluan />
        <Projects />
        <Dokumentasi />
        <TechStack />
        <Penutupan />
      </main>
      <SiteFooter />
    </>
  );
}
