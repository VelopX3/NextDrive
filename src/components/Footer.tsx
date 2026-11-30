import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { landingPages } from "@/lib/landing";
import { guides } from "@/lib/guides";

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-20 grid gap-10 md:grid-cols-3 items-start">
        <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
          <img src="/logo.webp" width={480} height={164} alt="Axom Car Rental logo" className="h-16 w-auto" />
          <p className="text-sm text-white/60 max-w-xs">
            Self-drive and chauffeur-driven cars and bikes on rent in {site.city}. Doorstep delivery in Guwahati.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-3 text-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Contact</p>
          <a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-primary transition-colors">
            <Phone className="w-4 h-4 text-primary" /> {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-primary transition-colors break-all">
            <Mail className="w-4 h-4 text-primary shrink-0" /> {site.email}
          </a>
          <span className="flex items-center gap-3 text-white/80">
            <MapPin className="w-4 h-4 text-primary" /> {site.city}
          </span>
        </div>

        <div className="flex flex-col items-center md:items-start gap-3 text-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Follow &amp; Chat</p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-primary transition-colors"
          >
            <Camera className="w-4 h-4 text-primary" /> Instagram {site.instagramHandle}
          </a>
          <a
            href={whatsappLink("Hi Axom Car Rental, I want to rent a vehicle.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-primary transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-primary" /> WhatsApp {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-20 mt-10">
        <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3 text-center md:text-left">Rentals in Guwahati</p>
        <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-white/70">
          {landingPages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}/`} className="hover:text-primary transition-colors">{p.navLabel}</Link>
            </li>
          ))}
          <li><Link href="/contact/" className="hover:text-primary transition-colors">Contact</Link></li>
        </ul>
        <p className="text-xs font-bold uppercase tracking-widest text-white/60 mt-6 mb-3 text-center md:text-left">Guides</p>
        <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-white/70">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className="hover:text-primary transition-colors">{g.h1}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="container mx-auto px-4 lg:px-20 mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {site.legalName} · {site.domain}
      </div>
    </footer>
  );
}
