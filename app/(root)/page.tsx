import type { Metadata } from "next";
import HeroSection from "./App_Chunks/Components/HeroSection";
import TabularSection from "./App_Chunks/Components/TabularSection";
import ThirdSection from "./App_Chunks/Components/ThirdSection";
import FourthSection from "./App_Chunks/Components/FourthSection";
import LogoMarquee from "./App_Chunks/Components/LogoMarquee";
import Form from "./App_Chunks/Components/Form";
import Blogs from "@/components/Blogs";
import { homepageJsonLd } from "./App_Chunks/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "Biz Growth Consultancy",
    type: "website",
    url: "/",
    title: "Biz Growth Consultancy | Business Setup and Management Consultants in UAE",
    description:
      "Get expert guidance on UAE business setup and management services. We provide top-notch solutions for company formation, licensing, visas, and more.",
  },
};

export default function Home() {
  const jsonLd = homepageJsonLd();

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
