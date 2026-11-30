import type { Metadata } from "next";
import { Camera, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import { site, whatsappLink, ogImage } from "@/lib/site";
import { deliveryAreas } from "@/lib/areas";

const title = "Contact Axom Car Rental Guwahati | Call or WhatsApp";
const description =
  "Contact Axom Car and Bike Rental in Guwahati. Call or WhatsApp +91 93654 87276 or email Rentalaxomcar@gmail.com. Doorstep delivery across Guwahati.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  openGraph: { type: "website", url: "/contact/", siteName: site.name, title, description, locale: "en_IN", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
};

export default function ContactPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: title,
      url: `${site.url}/contact/`,
      about: { "@id": `${site.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}/contact/` },
      ],
    },
  ];
  const card = "flex items-start gap-4 bg-white rounded-3xl p-6 border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary transition-colors";
  return (
    <div className="bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        h1="Contact Axom Car Rental"
        lead="The fastest way to book is WhatsApp. Send your dates, pick-up point and the car or bike you want, and we will confirm availability."
        crumbs={[{ name: "Contact" }]}
        whatsappText="Hi Axom Car Rental, I want to rent a vehicle."
      />
      <main className="container mx-auto px-4 lg:px-20 py-16">
        <h2 className="sr-only">Contact details</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <a href={whatsappLink("Hi Axom Car Rental, I want to rent a vehicle.")} target="_blank" rel="noopener noreferrer" className={card}>
            <MessageCircle className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">WhatsApp</p><p className="text-zinc-600">{site.phoneDisplay}</p></div>
          </a>
          <a href={`tel:${site.phone}`} className={card}>
            <Phone className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">Call</p><p className="text-zinc-600">{site.phoneDisplay}</p></div>
          </a>
          <a href={`mailto:${site.email}`} className={card}>
            <Mail className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">Email</p><p className="text-zinc-600 break-all">{site.email}</p></div>
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={card}>
            <Camera className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">Instagram</p><p className="text-zinc-600">{site.instagramHandle}</p></div>
          </a>
          <div className={card}>
            <MapPin className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">Service area</p><p className="text-zinc-600">{site.city}, with doorstep delivery across the city</p></div>
          </div>
          <div className={card}>
            <Clock className="w-6 h-6 text-primary shrink-0" />
            <div><p className="font-bold">Support</p><p className="text-zinc-600">24/7 on call and WhatsApp</p></div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-2">Doorstep delivery areas in Guwahati</h2>
          <p className="text-zinc-600 mb-6">We deliver cars and bikes to homes, hotels and offices across Guwahati, including:</p>
          <ul className="flex flex-wrap gap-2">
            {deliveryAreas.map((a) => (
              <li key={a} className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-sm text-zinc-700">{a}</li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <FloatingButton />
    </div>
  );
}
