"use client";

import { useEffect, useRef, useState } from "react";

export function LegacyExperience() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState({ clients: 0, pieces: 0, years: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setInView(true);
        });
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    const animate = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setCount({
        clients: Math.floor(p * 10000),
        pieces: Math.floor(p * 500),
        years: Math.floor(p * 100),
      });
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <section ref={ref} className="py-24 px-[7%] relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
        <div className={`rounded-xl overflow-hidden relative reveal ${inView ? "in" : ""} group`}>
          <div className="h-[520px] w-full bg-[linear-gradient(180deg,#070709, #13131a)] relative transition-transform duration-700 group-hover:scale-105">
            <img
              src="/images/hero-back/premium/digital-art-cosmic-star-illustration.jpg"
              alt="Cinematic legacy visual"
              className="h-full w-full object-cover opacity-95 mix-blend-overlay"
            />
            <div className="absolute inset-0 pointer-events-none" />
            <div className="rune" style={{ left: '6%', top: '10%', fontSize: 26 }}>✵</div>
            <div className="rune" style={{ right: '8%', top: '18%', fontSize: 20 }}>⚚</div>
          </div>
        </div>

        <div className={`space-y-6 reveal ${inView ? "in" : ""}`}>
          <h2 className="text-3xl font-semibold arcane-title">The Legacy of Magic — Vaulted Traditions</h2>
          <p className="arcane-sub">
            Ancient knowledge and guarded rituals preserved through time. Explore storied traditions,
            legendary artifacts, and practices that shape the world.
          </p>

          <div className="flex gap-6">
            <div className="arcane-glass p-6 arcane-border hover:scale-105 transition-transform duration-300">
              <div className="text-3xl text-[#e5d1b0] font-semibold">{count.clients.toLocaleString()}+</div>
              <div className="text-sm arcane-sub">Ancient Spells</div>
            </div>
            <div className="arcane-glass p-6 arcane-border hover:scale-105 transition-transform duration-300">
              <div className="text-3xl text-[#e5d1b0] font-semibold">{count.pieces}+</div>
              <div className="text-sm arcane-sub">Arcane Tomes</div>
            </div>
            <div className="arcane-glass p-6 arcane-border hover:scale-105 transition-transform duration-300">
              <div className="text-3xl text-[#e5d1b0] font-semibold">{count.years}+</div>
              <div className="text-sm arcane-sub">Magical Traditions</div>
            </div>
          </div>

          <p className="text-sm text-[#c9bfa3]">Every spell tells a story. Every symbol unlocks a mystery.</p>

          <div className="mt-4 flex gap-3">
            <a href="/profile" className="btn-primary inline-block">
              Begin Your Journey
            </a>
            <a href="/services" className="inline-block text-sm small-meta hover:underline">Explore Offerings</a>
          </div>
        </div>
      </div>
    </section>
  );
}
