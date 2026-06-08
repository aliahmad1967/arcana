"use client";


export function PremiumCards() {
  const images = [
    "/images/hero-back/premium/cartoon-dragon-character.jpg",
    "/images/hero-back/premium/digital-art-cosmic-star-illustration.jpg",
    "/images/hero-back/premium/lamp-design-with-fantastical-artistic-style.jpg",
    "/images/hero-back/premium/lamp-design-with-fantasy-style.jpg",
    "/images/hero-back/premium/portrait-man-holding-candlelight-looking-it.jpg",
    "/images/hero-back/premium/woman-posing-wearing-coat.jpg",
  ];

  const titleFrom = (path: string) => {
    const parts = path.split("/");
    const name = parts[parts.length - 1].replace(/\.jpg$/i, "");
    return name.replace(/[-_]+/g, " ").replace(/\b(\w)/g, (m) => m.toUpperCase());
  };

  return (
    <section className="max-w-6xl mx-auto px-[7%] py-16">
      <h3 className="text-2xl arcane-title mb-2">Premium Visual Archive — Curated Secrets</h3>
      <p className="arcane-sub text-sm mb-6">High-quality visuals and reference frames for collectors, storytellers, and ritualists.</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {images.map((src) => (
          <div key={src} className="group relative rounded-lg overflow-hidden glass-card arcane-border gold-glow-hover">
            <img src={src} alt={titleFrom(src)} className="w-full h-44 object-cover transform transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute left-3 bottom-3 arcane-badge">{titleFrom(src)}</div>
            <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="btn-primary text-sm">View</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PremiumCards;
