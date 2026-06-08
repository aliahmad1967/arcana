"use client";

import { useEffect, useRef, useState } from "react";

const products = [
  {
    id: "elemental",
    title: "Elemental Magic",
    desc: "Mastery over earth, fire, water, and air — primal forces bound to your will.",
    rarity: "Legendary",
    img: "/images/hero-back/premium/lamp-design-with-fantasy-style.jpg",
  },
  {
    id: "celestial",
    title: "Celestial Sorcery",
    desc: "Harness starlight and cosmic alignments to shape fate itself.",
    rarity: "Elder",
    img: "/images/hero-back/premium/digital-art-cosmic-star-illustration.jpg",
  },
  {
    id: "alchemy",
    title: "Ancient Alchemy",
    desc: "Transmute matter, brew immortal elixirs, and uncover philosopher's secrets.",
    rarity: "Rare",
    img: "/images/hero-back/premium/lamp-design-with-fantastical-artistic-style.jpg",
  },
  {
    id: "shadow",
    title: "Shadow Arts",
    desc: "Command the unseen, move through shade, and bind whispers to action.",
    rarity: "Mythic",
    img: "/images/hero-back/premium/portrait-man-holding-candlelight-looking-it.jpg",
  },
  {
    id: "runes",
    title: "Arcane Runes",
    desc: "Inscribe and awaken sigils that alter reality's rules.",
    rarity: "Ancient",
    img: "/images/hero-back/premium/woman-posing-wearing-coat.jpg",
  },
  {
    id: "dragon",
    title: "Dragon Magic",
    desc: "Tap into draconic legacy — fire, fury, and primal dominion.",
    rarity: "Ascendant",
    img: "/images/hero-back/premium/cartoon-dragon-character.jpg",
  },
];

export function FeaturedGoldCollections() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setInView(e.isIntersecting));
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className={`py-24 px-[7%] relative overflow-hidden`}
      aria-labelledby="arcane-arts-title"
    >
      <div className="arcane-particles" aria-hidden>
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="p"
            style={{ left: `${(i * 7) % 100}%`, top: `${(i * 13) % 100}%`, animation: `floaty ${8 + (i % 5)}s ease-in-out ${(i % 3) * 0.6}s infinite` }}
          />
        ))}
        <div className="rune" style={{ left: "8%", top: "18%", fontSize: 28, transform: "rotate(-12deg)", animation: "floaty 6s ease-in-out infinite" }}>✦</div>
        <div className="rune" style={{ right: "6%", top: "36%", fontSize: 22, transform: "rotate(8deg)", animation: "floaty 8s ease-in-out infinite" }}>ᚠ</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-8 max-w-2xl">
          <h2 id="arcane-arts-title" className="text-3xl font-semibold arcane-title">Featured Arcane Arts</h2>
          <p className="mt-3 arcane-sub max-w-xl">
            Cinematic presentations of the world's most powerful disciplines — immersive cards, subtle
            energy effects, and rare rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <article
              key={p.id}
              className={`arcane-glass arcane-border arcane-glow-hover reveal rounded-2xl overflow-hidden p-4 transition-transform duration-500 hover:scale-[1.02]`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="relative h-64 w-full overflow-hidden rounded-lg bg-[rgba(11,11,11,0.6)]">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover opacity-95" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute right-3 top-3 arcane-badge">{p.rarity}</div>
              </div>

              <div className="mt-4 flex items-start justify-between">
                <div className="pr-4">
                  <h3 className="text-lg font-semibold text-[#e5d1b0]">{p.title}</h3>
                  <p className="text-sm small-meta mt-1">{p.desc}</p>
                </div>
                <div className="text-right">
                  <button className="px-3 py-2 rounded-md bg-[#111] border border-transparent text-sm arcane-sub hover:opacity-90">Discover</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
