"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButton from "@/components/FloatingButton";
import CarCard from "@/components/CarCard";
import BikeCard from "@/components/BikeCard";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import { BadgeTag } from "@/components/ui/badge-tag";
import { seedCars, seedBikes } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { deliveryAreas } from "@/lib/areas";
import { guides } from "@/lib/guides";
import { sendGAEvent } from "@next/third-parties/google";
import { homeFaqJsonLd } from "@/lib/schema";
import { MapPin, Calendar, Search } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [minDate, setMinDate] = useState("");
  // The hero video only plays on larger screens; phones get the still image (faster LCP, less data).
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setShowVideo(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todayStr = today.toISOString().split('T')[0];
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    // Format to YYYY-MM-DD for the input type="date"
    setPickupDate(todayStr);
    setReturnDate(tomorrowStr);
    setMinDate(todayStr);
  }, []);

  const locationNames: Record<string, string> = {
    Airport: "Guwahati Airport",
    Railway: "Guwahati Railway Station",
    City: "Guwahati City",
  };

  const handleSearch = () => {
    if (!location || !pickupDate || !returnDate) {
      alert("Please select a location, pick-up date, and return date to check availability.");
      return;
    }
    const msg = `Hi Axom Car Rental, I want to check availability.\nPick-up: ${locationNames[location] ?? location}\nFrom: ${pickupDate}\nTo: ${returnDate}`;
    sendGAEvent("event", "contact", { method: "whatsapp", source: "availability_form", page_path: "/" });
    window.open(whatsappLink(msg), "_blank");
  };

  return (
    <div className="bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd).replace(/</g, "\\u003c") }} />
      {/* Hero & Navbar */}
      <div className="relative flex flex-col min-h-[500px] md:min-h-[600px] lg:min-h-[700px] overflow-hidden">
        {/* Full Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/hero-poster.webp"
            srcSet="/hero-poster-sm.webp 828w, /hero-poster.webp 1280w"
            sizes="100vw"
            alt=""
            aria-hidden="true"
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {showVideo && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/hero-poster.webp"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-black/50 z-0"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-20 pt-28 md:pt-32 pb-24 md:pb-32 h-full flex flex-col justify-center mt-12 md:mt-0">
          <BadgeTag 
            label="Special Offer" 
            text="Get flat 20% off on your first booking!" 
            className="mb-4 md:mb-6 w-fit" 
          />
          <h1 className="font-bold text-white leading-[1.1] drop-shadow-lg max-w-3xl" style={{ fontSize: 'clamp(2.5rem, 5vw + 1rem, 4.5rem)' }}>
            Car &amp; Bike Rental<br />in Guwahati
          </h1>
          <p className="text-white/90 mt-4 md:mt-6 max-w-xl text-base md:text-lg drop-shadow-md font-medium">
            Self-drive and chauffeur-driven cars from ₹1,700/day and bikes from ₹600/day.
            Doorstep delivery across Guwahati, including the airport and railway station.
          </p>
        </div>

        {/* Floating Navbar injected into the top */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
      </div>

      {/* Floating Search Bar */}
      <div className="relative z-20 container mx-auto px-4 -mt-16 md:-mt-10 mb-16 md:mb-20 flex justify-center">
        <div className="bg-white rounded-3xl md:rounded-full shadow-[0_10px_40px_rgb(0,0,0,0.1)] p-4 md:p-3 flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-8 w-full max-w-5xl">
          
          <div className="flex items-center gap-3 px-2 md:px-6 flex-1 text-zinc-600 w-full border-b md:border-b-0 md:border-r border-zinc-100 pb-3 md:pb-0">
            <MapPin className="w-5 h-5 shrink-0 text-zinc-400" />
            <select 
              aria-label="Pick-up location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent border-none outline-none w-full font-medium cursor-pointer text-sm md:text-base py-1"
            >
              <option value="">Choose a location</option>
              <option value="Airport">Guwahati Airport</option>
              <option value="Railway">Guwahati Railway Station</option>
              <option value="City">Guwahati City Center</option>
            </select>
          </div>
          
          <div className="flex items-center gap-3 px-2 md:px-6 flex-1 text-zinc-600 w-full border-b md:border-b-0 md:border-r border-zinc-100 pb-3 md:pb-0">
            <Calendar className="w-5 h-5 shrink-0 text-zinc-400" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Pick-up Date</span>
              <input 
                type="date" 
                aria-label="Pick-up date"
                value={pickupDate}
                min={minDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="bg-transparent border-none outline-none font-medium text-sm md:text-base text-zinc-800 w-full py-1 cursor-pointer" 
              />
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 md:px-6 flex-1 text-zinc-600 w-full pb-3 md:pb-0">
            <Calendar className="w-5 h-5 shrink-0 text-zinc-400" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Return Date</span>
              <input 
                type="date" 
                aria-label="Return date"
                value={returnDate}
                min={pickupDate || minDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="bg-transparent border-none outline-none font-medium text-sm md:text-base text-zinc-800 w-full py-1 cursor-pointer" 
              />
            </div>
          </div>

          <button 
            onClick={handleSearch}
            className="bg-primary text-white md:w-auto md:px-6 py-4 md:py-0 md:h-14 rounded-2xl md:rounded-full font-bold hover:bg-red-700 transition-colors shrink-0 mt-2 md:mt-0"
          >
            Check availability
          </button>
        </div>
      </div>

      <main className="flex-1 pb-20">
        {/* Fleet Section */}
        <section id="fleet" className="pb-20 scroll-mt-8">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="text-center mb-4">
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-2">Our Fleet</p>
              <h2 className="text-3xl font-bold">Cars on Rent</h2>
              <p className="text-zinc-500 mt-2">Self drive or with a chauffeur. Doorstep delivery in Guwahati.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {seedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </div>
        </section>

        <section id="bikes" className="pb-20 scroll-mt-8">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Bikes on Rent</h2>
              <p className="text-zinc-500 mt-2">Explore Guwahati and the Northeast on two wheels.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {seedBikes.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>
          </div>
        </section>


        {/* Services Section */}
        <section id="services" className="pb-20 scroll-mt-8">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-2">Why choose Axom?</p>
              <h2 className="text-3xl font-bold">Self Drive &amp; Chauffeur Car Rental in Guwahati</h2>
              <p className="text-zinc-500 mt-3">
                Axom Car Rental (axomcarrental.com), also known as Axom Car and Bike Rental, is a local car and bike rental in Guwahati, Assam. Rent a well-maintained hatchback,
                sedan, SUV or MUV for city travel, business meetings, family trips or a road trip across the Northeast,
                with 24/7 support on call and WhatsApp.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Self Drive Cars", href: "/self-drive-car-rental-guwahati/", text: "Drive on your own terms. Pick a Swift, Dzire, i20, Creta, Thar or Innova and explore Guwahati at your pace." },
                { title: "Car Rental with Driver", href: "/car-rental-with-driver-guwahati/", text: "Relax with an experienced local chauffeur for airport transfers, weddings, business travel and sightseeing." },
                { title: "Outstation Trips", href: "/outstation-car-rental-guwahati/", text: "Comfortable long drives from Guwahati to Shillong, Cherrapunji, Kaziranga, Tawang and across the Northeast." },
                { title: "Bike & Scooty Rental", href: "/bike-rental-guwahati/", text: "Royal Enfield Classic 350 and Himalayan, Pulsar, Apache and Activa on rent by the day." },
              ].map((item) => (
                <Link key={item.title} href={item.href} className="group bg-white rounded-3xl p-6 border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary transition-colors">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.text}</p>
                  <span className="inline-block mt-3 text-sm font-semibold text-primary">Learn more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery areas */}
        <section id="areas" className="pb-20 scroll-mt-8">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="text-center mb-8 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold">Doorstep Delivery Across Guwahati</h2>
              <p className="text-zinc-500 mt-3">
                Get your rental car or bike delivered to your home, hotel or office anywhere in Guwahati,
                including the airport and railway station.
              </p>
            </div>
            <ul className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
              {deliveryAreas.map((a) => (
                <li key={a} className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-sm text-zinc-700">{a}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Guides */}
        <section id="guides" className="pb-20 scroll-mt-8">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="text-center mb-8">
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-2">Plan your trip</p>
              <h2 className="text-3xl font-bold">Guwahati Car Rental &amp; Road Trip Guides</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}/`} className="block h-full bg-white rounded-3xl p-6 border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary transition-colors">
                    <h3 className="font-bold mb-2">{g.h1}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">{g.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Gallery Section */}
        <Gallery />

        {/* FAQ Section */}
        <Faq />

      </main>

      <Footer />
      <FloatingButton />
    </div>
  );
}
