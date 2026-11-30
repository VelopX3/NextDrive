import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import RichText from "@/components/RichText";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import CarCard from "@/components/CarCard";
import BikeCard from "@/components/BikeCard";
import { landingPages, getLandingPage } from "@/lib/landing";
import { seedCars, seedBikes } from "@/lib/data";
import { site, ogImage } from "@/lib/site";
import { guides } from "@/lib/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};
  const url = `/${page.slug}/`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: site.name, title: page.title, description: page.description, locale: "en_IN", images: [ogImage] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [ogImage.url] },
  };
}

const largeCars = ["Maruti Suzuki Ertiga", "Maruti Suzuki XL6", "Kia Carens", "Toyota Innova Crysta", "Toyota Innova Hycross", "Mahindra Scorpio-N", "Hyundai Creta", "Toyota Fortuner"];

export default async function LandingRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const url = `${site.url}/${page.slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      serviceType: page.navLabel,
      url,
      description: page.description,
      areaServed: { "@type": "City", name: "Guwahati" },
      provider: { "@id": `${site.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  const cars = page.vehicles === "large-cars" ? seedCars.filter((c) => largeCars.includes(c.name)) : seedCars;
  const others = landingPages.filter((p) => p.slug !== page.slug);

  return (
    <div className="bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <PageHero
        h1={page.h1}
        lead={page.lead}
        crumbs={[{ name: page.h1 }]}
        whatsappText={`Hi Axom Car Rental, I'm interested in ${page.navLabel.toLowerCase()}.`}
      />

      <main className="pb-20">
        <section className="container mx-auto px-4 lg:px-20 py-16 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 text-zinc-600 leading-relaxed text-base md:text-lg">
            {page.body.map((p, i) => <p key={i}><RichText text={p} /></p>)}
          </div>
          <ul className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-3 h-fit">
            {page.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-zinc-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="container mx-auto px-4 lg:px-20 pb-16">
          <h2 className="text-3xl font-bold text-center mb-4">{page.vehiclesHeading}</h2>
          {page.vehicles === "bikes" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mt-8">
              {seedBikes.map((b) => <BikeCard key={b.id} bike={b} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {cars.map((c) => <CarCard key={c.id} car={c} />)}
            </div>
          )}
        </section>

        <section className="container mx-auto px-4 lg:px-20 max-w-4xl pb-16">
          <h2 className="text-3xl font-bold mb-6">Frequently asked questions</h2>
          <div className="space-y-4">
            {page.faqs.map((f) => (
              <details key={f.question} className="bg-white border border-zinc-200 rounded-2xl px-6 py-5 group">
                <summary className="font-semibold text-zinc-800 text-lg cursor-pointer list-none">{f.question}</summary>
                <p className="text-zinc-600 mt-3 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-20 pb-12">
          <h2 className="text-xl font-bold mb-4">Helpful guides</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}/`} className="block bg-white border border-zinc-200 rounded-2xl px-5 py-4 font-semibold text-zinc-800 hover:border-primary hover:text-primary transition-colors">
                  {g.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="container mx-auto px-4 lg:px-20 pb-4">
          <h2 className="text-xl font-bold mb-4">More rental services in Guwahati</h2>
          <div className="flex flex-wrap gap-3">
            {others.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`} className="px-4 py-2 rounded-full border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 hover:border-primary hover:text-primary transition-colors">
                {p.navLabel}
              </Link>
            ))}
            <Link href="/" className="px-4 py-2 rounded-full border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 hover:border-primary hover:text-primary transition-colors">
              All cars &amp; bikes
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButton />
    </div>
  );
}
