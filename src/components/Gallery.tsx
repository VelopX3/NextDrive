import { site } from "@/lib/site";

export default function Gallery() {
  const images = Array.from({ length: 24 }, (_, i) => `/gallery/${i + 1}.jpg`);

  return (
    <section className="py-20 bg-white" id="gallery">
      <div className="container mx-auto px-4 lg:px-20">
        <div className="text-center mb-12">
          <p className="text-xs text-zinc-400 uppercase font-bold tracking-widest mb-2">Build Trust</p>
          <h2 className="text-3xl font-bold">Our Happy Customers &amp; Cars</h2>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-sm font-semibold text-primary hover:underline"
          >
            More on Instagram {site.instagramHandle}
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <div key={idx} className="relative aspect-square overflow-hidden rounded-2xl group">
              <img 
                src={src} 
                alt={`Axom Car Rental customer photo ${idx + 1}`}
                loading="lazy" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
