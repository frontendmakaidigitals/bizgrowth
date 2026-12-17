export const SITE_URL = "https://www.bizgrowthconsultancy.com";

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "Organization",
      name: "Biz Growth Consultancy",
      url: SITE_URL,
    },
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: `${SITE_URL}${path}`,
  };
}

export const SITE_NAME = "Biz Growth Consultancy";

// Single source of truth for the business phone number (E.164 + display form).
export const PHONE_E164 = "+971559391238";
export const PHONE_DISPLAY = "+971 55 939 1238";

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/profile.php?id=61571182376298",
  "https://www.instagram.com/bizgrowthconsultancy",
  "https://www.linkedin.com/company/biz-growth-management-consultancy",
  "https://www.youtube.com/channel/UClP4eQveraGLOcvVA_KCKZA",
];

export function organizationJsonLd() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["Biz Growth", "BizGrowth Consultancy"],
    url: SITE_URL,
    logo: `${SITE_URL}/PrimaryLogo/Logo.png`,
    image: `${SITE_URL}/PrimaryLogo/Logo.png`,
    email: "info@bizgrowthconsultancy.com",
    telephone: PHONE_E164,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 3307, Churchill Towers, Business Bay",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: "AE",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["English"],
    },
    sameAs: SOCIAL_PROFILES,
  };
}

export function homepageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "Biz Growth",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      organizationJsonLd(),
    ],
  };
}

// Normalise a slug or label so "PRO & Visa Services", "golden visa" and
// "pro-and-visa-services" all compare equal.
export function normSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
