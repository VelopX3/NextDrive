import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import CarCard from "@/components/CarCard";
import BikeCard from "@/components/BikeCard";
import { landingPages, getLandingPage } from "@/lib/landing";
import { seedCars, seedBikes } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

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
    openGraph: { type: "website", url, siteName: site.name, title: page.title, description: page.description, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description },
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

      <div className="relative bg-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-poster.jpg')] bg-cover bg-center opacity-40" aria-hidden="true" />
        <div className="relative z-10 container mx-auto px-4 lg:px-20 pt-32 pb-16 md:pt-40 md:pb-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60 mb-4">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span className="text-white/90">{page.h1}</span>
          </nav>
          <h1 className="font-bold text-white leading-[1.1] max-w-3xl" style={{ fontSize: "clamp(2.25rem, 4vw + 1rem, 4rem)" }}>
            {page.h1}
          </h1>
          <p className="text-white/90 mt-4 md:mt-6 max-w-2xl text-base md:text-lg font-medium">{page.lead}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href={whatsappLink(`Hi Axom Car Rental, I'm interested in ${page.navLabel.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-colors">
              <MessageCircle className="w-5 h-5" /> Book on WhatsApp
            </a>
            <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 bg-white text-zinc-900 px-6 py-3 rounded-full font-bold hover:bg-zinc-100 transition-colors">
              <Phone className="w-5 h-5" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
      </div>

      <main className="pb-20">
        <section className="container mx-auto px-4 lg:px-20 py-16 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 text-zinc-600 leading-relaxed text-base md:text-lg">
            {page.body.map((p, i) => <p key={i}>{p}</p>)}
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
