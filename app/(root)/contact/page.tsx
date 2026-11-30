import React from "react";
import ContactPage from "./ContactPage";
import { Metadata } from "next";
import { webPageJsonLd } from "../App_Chunks/lib/seo";

const TITLE = "Contact Us | Biz Growth - Business Setup Consultants in Dubai";
const DESCRIPTION =
  " We’re here to help you navigate the process of setting up your business and support services in the UAE. Whether you’re just starting or looking to expand, our team of experts is ready to provide personalized, professional support every step of the way.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
};

const page = () => {
  const jsonLd = webPageJsonLd({
    name: TITLE,
    description: DESCRIPTION,
    path: "/contact",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPage />
    </>
  );
};

export default page;
