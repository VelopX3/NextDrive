import { site } from "@/lib/site";

export default function Gallery() {
  const alts = ["Two customers with a rented Hyundai Grand i10 Nios at night in Guwahati", "Customer with a rented silver SUV in Guwahati", "Customer with a rented white Maruti Suzuki Swift at night", "Customer with a rented white hatchback in Guwahati", "Customers with a rented white car on a highway near Guwahati", "Customer with a rented grey Maruti Suzuki Swift", "Two customers with a rented white Maruti Suzuki Swift at night", "Customer with a rented white Maruti Suzuki Swift on a Guwahati street", "Customer with a rented white Maruti Suzuki Swift on a highway", "White Maruti Suzuki Ertiga available on rent in Guwahati", "Customer with a rented SUV on a bridge at night", "Customer with a rented white Hyundai Grand i10 Nios on a Guwahati road", "Customer with a rented black Mahindra Thar by a river in Assam", "Customer with a rented white Hyundai Grand i10 Nios", "Customer with a rented white car on a hill road near Guwahati", "Customer with a rented SUV on a bridge in Guwahati", "Customer with a rented white car on a misty hill road", "Group of four customers with a rented white car", "Customer with a rented white Maruti Suzuki Swift", "White Mahindra Scorpio available on rent in Guwahati", "Customer with a rented Maruti Suzuki Swift at night in Guwahati", "Customer with a rented white Hyundai Grand i10 Nios", "White Maruti Suzuki Ertiga parked outside a home in Guwahati", "Silver Maruti Suzuki Ertiga on a Guwahati road at night"];
  const images = alts.map((_, i) => `/gallery/${i + 1}.jpg`);

  return (
    <section className="py-20 bg-white" id="gallery">
      <div className="container mx-auto px-4 lg:px-20">
        <div className="text-center mb-12">
          <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-2">Build Trust</p>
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
                src={src.replace("/gallery/", "/gallery/sm/").replace(".jpg", ".webp")}
                srcSet={`${src.replace("/gallery/", "/gallery/sm/").replace(".jpg", ".webp")} 600w, ${src} 1200w`}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                width={600}
                height={600} 
                alt={alts[idx]}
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
