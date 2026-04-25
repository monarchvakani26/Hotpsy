import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/images/coffee-1.png", alt: "Latte Art" },
    { src: "/images/food-1.png", alt: "Margherita Pizza" },
    { src: "/images/hero-bg.png", alt: "Cafe Interior Cozy" },
    { src: "/images/coffee-1.png", alt: "Roast Collection" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {images.map((img, i) => (
        <div key={i} className="relative h-64 overflow-hidden rounded-2xl group border border-border shadow-sm">
          <Image 
            src={img.src} 
            alt={img.alt} 
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-medium text-lg tracking-wide">{img.alt}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
