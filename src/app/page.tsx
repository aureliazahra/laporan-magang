import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Biodata } from "@/components/sections/Biodata";
import { Iduka } from "@/components/sections/Iduka";
import { Pendahuluan } from "@/components/sections/Pendahuluan";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Dokumentasi } from "@/components/sections/Dokumentasi";
import { Penutupan } from "@/components/sections/Penutupan";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Biodata />
        <Iduka />
        <Pendahuluan />
        <TechStack />
        <Projects />
        <Dokumentasi />
        <Penutupan />
      </main>
      <SiteFooter />
    </>
  );
}
