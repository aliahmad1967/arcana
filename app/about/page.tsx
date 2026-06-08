import { HeroScrollSection } from "@/components/HeroScrollSection";

export default function About() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-[#e5d1b0]">
      <HeroScrollSection>
        <main className="relative z-10 flex flex-1 flex-col justify-center px-[7%]">
          <section className="max-w-3xl">
            <h1 className="text-[clamp(2rem,4.5vw,3rem)] font-normal leading-tight tracking-[0.02em] text-[#e5d1b0]">
              About Arcana
            </h1>
            <p className="mt-6 text-[1rem] leading-relaxed text-[#c5a059]">
              Arcana is dedicated to exploring the mysteries of magic and the
              arcane. We blend tradition with modern practice to help seekers
              discover deeper insight and mastery.
            </p>
            <p className="mt-4 text-[1rem] leading-relaxed text-[#c5a059]">
              Our offerings include guided study, enchantment workshops, and
              bespoke consultations for practitioners at every level.
            </p>
          </section>
        </main>
      </HeroScrollSection>
    </div>
  );
}
