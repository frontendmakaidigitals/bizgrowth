import React from "react";
import AboutPage from "./AboutPage";
import { Metadata } from "next";
import { webPageJsonLd } from "../App_Chunks/lib/seo";

const TITLE = "Company Formation and Business Management | Dubai, UAE";
const DESCRIPTION =
  "Your trusted partner in setting up and growing your business in the UAE. We simplify the complexities of company formation, ensuring a quick and efficient process";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
};

const Page = () => {
  const jsonLd = webPageJsonLd({
    name: TITLE,
    description: DESCRIPTION,
    path: "/about",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPage />
    </>
  );
};

export default Page;
