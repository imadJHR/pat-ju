import { BUSINESS_INFO } from "@/data/business";
import { SITE_URL } from "@/lib/site";

export function buildGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS_INFO.name,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        email: BUSINESS_INFO.contact.email,
        telephone: BUSINESS_INFO.contact.phone,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BUSINESS_INFO.name,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...BUSINESS_INFO.locations.map((location) => ({
        "@type": "Bakery",
        "@id": `${SITE_URL}/#location-${location.number}`,
        name: location.name,
        telephone: location.phone,
        address: {
          "@type": "PostalAddress",
          ...location.postalAddress,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: location.geo.latitude,
          longitude: location.geo.longitude,
        },
        openingHoursSpecification: location.openingHours.map((hours) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
          opens: hours.opens,
          closes: hours.closes,
        })),
        hasMap: location.mapUrl,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      })),
    ],
  };
}
