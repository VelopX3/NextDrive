import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import { guides } from "@/lib/guides";
import { site, ogImage } from "@/lib/site";

const title = "Guwahati Car Rental & Road Trip Guides | Axom";
const description =
  "Practical guides for renting a car or bike in Guwahati and planning road trips to Shillong, Kaziranga, Tawang and across the Northeast.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/" },
  openGraph: { type: "website", url: "/guides/", siteName: site.name, title, description, locale: "en_IN", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
};

export default function GuidesIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides/` },
    ],
  };
  return (
    <div className="bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        h1="Car Rental & Road Trip Guides"
        lead="Everything you need to rent a car or bike in Guwahati and plan your trip across the Northeast."
        crumbs={[{ name: "Guides" }]}
        whatsappText="Hi Axom Car Rental, I'd like help planning a trip."
      />
      <main className="container mx-auto px-4 lg:px-20 py-16">
        <ul className="grid gap-8 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className="group block bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary transition-colors">
                <img src={g.image} alt={g.imageAlt} width={1200} height={1200} loading="lazy" className="w-full aspect-[16/9] object-cover" />
                <div className="p-6">
                  <h2 className="text-xl font-bold group-hover:text-primary transition-colors">{g.h1}</h2>
                  <p className="text-zinc-600 mt-2">{g.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      <FloatingButton />
    </div>
  );
}
