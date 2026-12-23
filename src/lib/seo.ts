import type { ServicePage } from "@/lib/services"

export const SITE_URL = "https://tousifqasim.dev"

export const PROFILE_IMAGE =
  "https://res.cloudinary.com/dy3l9ls1n/image/upload/q_auto/f_auto/v1781940829/Tousif-Qasim_y8xwis.webp"

export const SITE_TITLE = "Tousif Qasim | WordPress, Shopify & WHMCS Developer in Lahore"

export const SITE_DESCRIPTION =
  "Hire Tousif Qasim, a WordPress, Shopify and WHMCS developer in Lahore, Pakistan, and owner of the web hosting companies DigiX and CloudX Host."

const personId = `${SITE_URL}/#person`
const websiteId = `${SITE_URL}/#website`
const digixId = "https://digix.com.pk/#organization"
const cloudxId = "https://cloudxhost.org/#organization"

// Keep these facts in step with the Work Experience section in src/app/page.tsx:
// search engines expect structured data to match the page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE_URL}/`,
      name: "Tousif Qasim",
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Tousif Qasim",
      url: `${SITE_URL}/`,
      image: PROFILE_IMAGE,
      description: SITE_DESCRIPTION,
      jobTitle: ["WordPress, Shopify & WHMCS Developer", "IT Director"],
      email: "contact@tousifqasim.dev",
      telephone: "+923286477314",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      worksFor: [
        { "@type": "Organization", name: "Ghais Jhuggi Taleem Foundation", url: "https://gjtfoundation.com/" },
        { "@id": digixId },
        { "@id": cloudxId },
      ],
      knowsAbout: ["WordPress", "WooCommerce", "Shopify", "WHMCS", "Web hosting", "Website security", "Custom SaaS development", "Web portal development"],
      sameAs: [
        "https://www.linkedin.com/in/itxtousifahmad",
        "https://www.facebook.com/imtousifqasim",
        "https://www.instagram.com/tousifqasim/",
        "https://www.tiktok.com/@itxtousifahmad",
        "https://twitter.com/tousifqasim",
      ],
    },
    {
      "@type": "Organization",
      "@id": digixId,
      name: "DigiX",
      url: "https://digix.com.pk/",
      description: "Web hosting company owned by Tousif Qasim, offering shared, WordPress, Python and Node.js hosting, cloud VPS, domain registration and SSL.",
      foundingDate: "2025-09",
      founder: { "@id": personId },
    },
    {
      "@type": "Organization",
      "@id": cloudxId,
      name: "CloudX Host",
      url: "https://cloudxhost.org/",
      description: "Web hosting company owned by Tousif Qasim, running on a custom-built solution.",
      foundingDate: "2026-09",
      founder: { "@id": personId },
    },
  ],
}

// Home page only: the page that is about the person.
export const homePageData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  isPartOf: { "@id": websiteId },
  mainEntity: { "@id": personId },
}

export function servicePageData(page: ServicePage) {
  const url = `${SITE_URL}/services/${page.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.metaDescription,
        url,
        provider: { "@id": personId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
    ],
  }
}
