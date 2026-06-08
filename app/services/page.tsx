import { HeroScrollSection } from "@/components/HeroScrollSection";

const services = [
  { title: "Personal Readings", desc: "Intuitive guidance tailored to you." },
  { title: "Workshops", desc: "Hands-on sessions for skill development." },
  { title: "Rituals & Enchantments", desc: "Custom-crafted magical services." },
];

export default function Services() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-[#e5d1b0]">
      <HeroScrollSection>
        <main className="relative z-10 flex flex-1 flex-col justify-center px-[7%]">
          <section className="max-w-4xl">
            <h1 className="text-[clamp(2rem,4.5vw,3rem)] font-normal leading-tight tracking-[0.02em] text-[#e5d1b0]">
              Our Services
            </h1>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="rounded border border-[#2b2b2b] p-6">
                  <h3 className="text-lg text-[#d4af37]">{s.title}</h3>
                  <p className="mt-2 text-[#c5a059]">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </HeroScrollSection>
    </div>
  );
}
