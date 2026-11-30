import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import { site, whatsappLink } from "@/lib/site";

type Crumb = { name: string; href?: string };

export default function PageHero({
  h1,
  lead,
  crumbs,
  whatsappText,
}: {
  h1: string;
  lead: string;
  crumbs: Crumb[];
  whatsappText: string;
}) {
  return (
    <div className="relative bg-black overflow-hidden">
      <img
        src="/hero-poster.webp"
        srcSet="/hero-poster-sm.webp 828w, /hero-poster.webp 1280w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1280}
        height={720}
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative z-10 container mx-auto px-4 lg:px-20 pt-32 pb-16 md:pt-40 md:pb-24">
        <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-4">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c.name}>
              {" "}<span aria-hidden="true">/</span>{" "}
              {c.href ? <Link href={c.href} className="hover:text-white">{c.name}</Link> : <span className="text-white/90">{c.name}</span>}
            </span>
          ))}
        </nav>
        <h1 className="font-bold text-white leading-[1.1] max-w-3xl" style={{ fontSize: "clamp(2.25rem, 4vw + 1rem, 4rem)" }}>
          {h1}
        </h1>
        <p className="text-white/90 mt-4 md:mt-6 max-w-2xl text-base md:text-lg font-medium">{lead}</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-colors">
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
  );
}
