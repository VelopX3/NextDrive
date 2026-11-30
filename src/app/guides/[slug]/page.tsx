import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import RichText from "@/components/RichText";
import { guides, getGuide } from "@/lib/guides";
import { landingPages } from "@/lib/landing";
import { site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const url = `/guides/${g.slug}/`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: g.title,
      description: g.description,
      locale: "en_IN",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: g.image, alt: g.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description, images: [g.image] },
  };
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const url = `${site.url}/guides/${g.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: g.h1,
      description: g.description,
      image: `${site.url}${g.image}`,
      datePublished: g.published,
      dateModified: g.updated,
      inLanguage: "en-IN",
      mainEntityOfPage: url,
      author: { "@type": "Organization", "@id": `${site.url}/#business`, name: site.legalName, url: site.url },
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides/` },
        { "@type": "ListItem", position: 3, name: g.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <div className="bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        h1={g.h1}
        lead={plain(g.intro[g.intro.length - 1])}
        crumbs={[{ name: "Guides", href: "/guides/" }, { name: g.h1 }]}
        whatsappText={`Hi Axom Car Rental, I read your guide "${g.h1}" and want to book.`}
      />

      <main className="container mx-auto px-4 lg:px-20 py-16">
        <article className="max-w-3xl mx-auto text-zinc-700 leading-relaxed text-base md:text-lg">
          <p className="text-sm text-zinc-500 mb-6">
            By {site.legalName} · Updated <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>
          </p>
          <img src={g.image} alt={g.imageAlt} width={1200} height={1200} className="w-full aspect-[16/9] object-cover rounded-3xl mb-8" />
          {g.intro.slice(0, -1).map((p, i) => (
            <p key={i} className="mb-4"><RichText text={p} /></p>
          ))}

          {g.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-2xl font-bold text-zinc-900 mb-4">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mb-4"><RichText text={p} /></p>
              ))}
              {s.list && (
                <ul className="list-disc pl-6 space-y-2">
                  {s.list.map((li) => (
                    <li key={li}><RichText text={li} /></li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-zinc-900 mb-4">Frequently asked questions</h2>
            {g.faqs.map((f) => (
              <div key={f.question} className="mb-6">
                <h3 className="font-semibold text-zinc-900 text-lg">{f.question}</h3>
                <p className="mt-1">{f.answer}</p>
              </div>
            ))}
          </section>

          <div className="mt-12 bg-black text-white rounded-3xl p-8">
            <p className="text-xl font-bold">{g.cta}</p>
            <a href={whatsappLink(`Hi Axom Car Rental, I read "${g.h1}" and want to book.`)} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-colors">
              Book on WhatsApp
            </a>
          </div>
        </article>

        <nav aria-label="More guides and services" className="max-w-3xl mx-auto mt-16 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-bold mb-3">More guides</h2>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}><Link href={`/guides/${o.slug}/`} className="text-primary font-semibold hover:underline">{o.h1}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold mb-3">Rental services</h2>
            <ul className="space-y-2">
              {landingPages.map((p) => (
                <li key={p.slug}><Link href={`/${p.slug}/`} className="text-primary font-semibold hover:underline">{p.navLabel}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
      </main>
      <Footer />
      <FloatingButton />
    </div>
  );
}
