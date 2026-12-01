import { site } from "@/lib/site";
import { seedCars, seedBikes } from "@/lib/data";
import { faqs } from "@/lib/faqs";

const offer = (name: string, price: number, image: string) => ({
  "@type": "Offer",
  price,
  priceCurrency: "INR",
  priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "INR", unitText: "DAY" },
  itemOffered: { "@type": "Product", name: `${name} on rent in Guwahati`, image: `${site.url}${encodeURI(image)}` },
});

export const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: [site.name, ...site.altNames.filter((n) => n !== site.legalName)],
    slogan: "Car and bike rental in Guwahati",
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/opengraph-image.jpg`,
    description:
      "Self-drive and chauffeur-driven car and bike rental in Guwahati, Assam, with doorstep delivery, airport pick-up and outstation trips.",
    telephone: site.phone,
    email: site.email,
    priceRange: "₹600 – ₹4,500 per day",
    address: { "@type": "PostalAddress", addressLocality: "Guwahati", addressRegion: "Assam", addressCountry: "IN" },
    areaServed: ["Guwahati", "Assam", "Meghalaya", "Arunachal Pradesh", "Northeast India"].map((name) => ({ "@type": "Place", name })),
    sameAs: [site.instagram],
    knowsAbout: ["Self drive car rental", "Car rental with driver", "Bike rental", "Airport car rental", "Outstation car rental"],
    contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "reservations", availableLanguage: ["English", "Hindi", "Assamese"] },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cars and bikes on rent",
      itemListElement: [
        ...seedCars.map((c) => offer(c.name, c.pricePerDay, c.image)),
        ...seedBikes.map((b) => offer(b.name, b.pricePerDay, b.image)),
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    alternateName: site.altNames,
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-IN",
  },
];

export const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.replace(/\n•\s*/g, " ").replace(/\n/g, " ") },
    })),
  };
