import type { Metadata } from "next";
import HeroSection from "./App_Chunks/Components/HeroSection";
import TabularSection from "./App_Chunks/Components/TabularSection";
import ThirdSection from "./App_Chunks/Components/ThirdSection";
import FourthSection from "./App_Chunks/Components/FourthSection";
import LogoMarquee from "./App_Chunks/Components/LogoMarquee";
import Form from "./App_Chunks/Components/Form";
import Blogs from "@/components/Blogs";
import { organizationJsonLd } from "./App_Chunks/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = organizationJsonLd();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <TabularSection />
      <ThirdSection />
      <FourthSection />
      <div className="">
        <Blogs />
      </div>
      <LogoMarquee />
      <Form />
    </div>
  );
}
