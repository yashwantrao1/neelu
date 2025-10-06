import Image from "next/image";
import Header from "@/components/Header";
import HeroFrame from "@/components/HeroFrame";
import AboutSection from "@/components/AboutSection";
import ChecklistSection from "@/components/ChecklistSection";
import WhyAddocSection from "@/components/WhyAddocSection";
import WellPositionedSection from "@/components/WellPositionedSection";
import OutputSection from "@/components/OutputSection";

export default function Home() {
  return (
    <>
    <Header />
    <HeroFrame />
    <AboutSection />
    <ChecklistSection />
    <WhyAddocSection />
    <WellPositionedSection />
    <OutputSection />
    </>
  );
}
