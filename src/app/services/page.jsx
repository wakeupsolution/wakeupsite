
import ServicesClient from "./ServicesClient";

import { seoConfig } from "@/lib/seo/config";
import { generatePageMetadata } from "@/lib/seo/metadata";

// ==========================================
// SERVICES PAGE SEO METADATA
// ==========================================

export const metadata = generatePageMetadata({
  title: "Website Design Company in Chennai | WakeUp Solution",

  description:
    "WakeUp Solution provides professional website design, business website development, mobile apps, SEO and digital marketing services in Chennai.",

  path: "/services",
});

// ==========================================
// SERVICES LIST
// Existing section links from ServicesClient.jsx
// ==========================================

const services = [
  {
    name: "Website Design",
    description:
      "Professional and mobile-friendly websites for businesses to showcase their services and reach customers.",
    url: `${seoConfig.siteUrl}/services#web-dev`,
  },
  {
    name: "Mobile App Development",
    description:
      "Android and iOS applications to help businesses connect with customers and manage their services.",
    url: `${seoConfig.siteUrl}/services#app-dev`,
  },
  {
    name: "Google SEO Services",
    description:
      "Website optimization to improve Google search visibility and help customers find your business.",
    url: `${seoConfig.siteUrl}/services#seo`,
  },
  {
    name: "Digital Marketing & Online Ads",
    description:
      "Online advertising through Google, Facebook and Instagram to reach potential customers.",
    url: `${seoConfig.siteUrl}/services#marketing`,
  },
  {
    name: "Online Shopping Website",
    description:
      "E-commerce websites with product displays, online payments and order management features.",
    url: `${seoConfig.siteUrl}/services#ecommerce`,
  },
];

// ==========================================
// COLLECTION PAGE + ITEM LIST SCHEMA
// ==========================================

const servicesSchema = {
  "@context": "https://schema.org",

  "@type": "CollectionPage",

  "@id": `${seoConfig.siteUrl}/services#webpage`,

  name: "Our Services - WakeUp Solution",

  description:
    "Explore website design, mobile app development, Google SEO, digital marketing and e-commerce website services from WakeUp Solution.",

  url: `${seoConfig.siteUrl}/services`,

  isPartOf: {
    "@type": "WebSite",

    "@id": `${seoConfig.siteUrl}/#website`,

    name: seoConfig.siteName,

    url: seoConfig.siteUrl,
  },

  mainEntity: {
    "@type": "ItemList",

    "@id": `${seoConfig.siteUrl}/services#service-list`,

    name: "Services Offered by WakeUp Solution",

    numberOfItems: services.length,

    itemListOrder: "https://schema.org/ItemListOrderAscending",

    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",

      position: index + 1,

      name: service.name,

      description: service.description,

      url: service.url,
    })),
  },
};

// ==========================================
// SERVICES PAGE COMPONENT
// ==========================================

export default function ServicesPage() {
  return (
    <>
      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* SERVICES PAGE CONTENT */}

      <ServicesClient />
    </>
  );
}
