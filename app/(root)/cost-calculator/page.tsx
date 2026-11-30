import React from "react";
import CalculatorPage from "./CalculatorPage";
import { Metadata } from "next";
import { webPageJsonLd } from "../App_Chunks/lib/seo";

const TITLE = "Get an Estimate Cost in setting up your Business ";
const DESCRIPTION =
  "We will provide an instant quote and give you the option to schedule a meeting with one of our setup specialists if you require further assistance.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/cost-calculator",
  },
};

const page = () => {
  const jsonLd = webPageJsonLd({
    name: TITLE,
    description: DESCRIPTION,
    path: "/cost-calculator",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CalculatorPage />
    </>
  );
};

export default page;
