function CrystalBallIcon() {
  return (
    <svg
      className="icon-glow"
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="44" cy="78" rx="22" ry="4" fill="#3d2e10" opacity="0.6" />
      <path
        d="M28 68 L36 52 L52 52 L60 68 Z"
        fill="url(#standGrad)"
        stroke="#d4af37"
        strokeWidth="0.8"
      />
      <rect x="34" y="66" width="20" height="6" rx="1" fill="#8b6914" />
      <circle cx="44" cy="34" r="22" fill="url(#ballGrad)" stroke="#d4af37" strokeWidth="1" />
      <ellipse cx="38" cy="28" rx="8" ry="5" fill="white" opacity="0.25" />
      <circle cx="44" cy="34" r="14" fill="url(#innerGlow)" opacity="0.5" />
      <path
        d="M40 30 Q44 26 48 30"
        stroke="#fff8e7"
        strokeWidth="0.6"
        fill="none"
        opacity="0.4"
      />
      <defs>
        <linearGradient id="standGrad" x1="28" y1="52" x2="60" y2="68">
          <stop offset="0%" stopColor="#8b6914" />
          <stop offset="100%" stopColor="#5c4a1a" />
        </linearGradient>
        <radialGradient id="ballGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#f0e6c8" />
          <stop offset="40%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#6b5520" />
        </radialGradient>
        <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8e7" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function ArcaneBookIcon() {
  return (
    <svg
      className="icon-glow"
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 24 C18 20 22 18 28 18 L44 22 L60 18 C66 18 70 20 70 24 L70 64 C70 68 66 70 60 70 L44 66 L28 70 C22 70 18 68 18 64 Z"
        fill="url(#bookGrad)"
        stroke="#d4af37"
        strokeWidth="1"
      />
      <path d="M44 22 L44 66" stroke="#8b6914" strokeWidth="1.2" />
      <path
        d="M24 30 L38 32 M24 38 L38 40 M24 46 L36 48"
        stroke="#d4af37"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d="M64 30 L50 32 M64 38 L50 40 M64 46 L52 48"
        stroke="#d4af37"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d="M52 18 Q58 14 64 20"
        stroke="#e5d1b0"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
      <circle cx="58" cy="16" r="2" fill="#d4af37" opacity="0.8" />
      <circle cx="62" cy="22" r="1.5" fill="#d4af37" opacity="0.6" />
      <defs>
        <linearGradient id="bookGrad" x1="18" y1="18" x2="70" y2="70">
          <stop offset="0%" stopColor="#8b6914" />
          <stop offset="50%" stopColor="#c5a059" />
          <stop offset="100%" stopColor="#6b5520" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MagicWandIcon() {
  return (
    <svg
      className="icon-glow"
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line
        x1="20"
        y1="68"
        x2="58"
        y2="30"
        stroke="url(#wandGrad)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <polygon
        points="58,30 62,22 66,30 62,34"
        fill="#d4af37"
        stroke="#e5d1b0"
        strokeWidth="0.5"
      />
      <circle cx="62" cy="26" r="3" fill="#fff8e7" opacity="0.9" />
      <path
        d="M66 18 L68 14 M72 22 L76 20 M70 28 L74 30 M64 14 L66 10"
        stroke="#d4af37"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="68" cy="14" r="1.5" fill="#e5d1b0" />
      <circle cx="76" cy="20" r="1.2" fill="#d4af37" />
      <circle cx="74" cy="30" r="1" fill="#e5d1b0" />
      <circle cx="66" cy="10" r="1.3" fill="#d4af37" />
      <circle cx="78" cy="16" r="0.8" fill="#e5d1b0" opacity="0.7" />
      <defs>
        <linearGradient id="wandGrad" x1="20" y1="68" x2="58" y2="30">
          <stop offset="0%" stopColor="#5c4a1a" />
          <stop offset="100%" stopColor="#8b6914" />
        </linearGradient>
      </defs>
    </svg>
  );
}

import { FeaturedGoldCollections } from "@/components/FeaturedGoldCollections";
import { HeroScrollSection } from "@/components/HeroScrollSection";
import { LegacyExperience } from "@/components/LegacyExperience";
import PremiumCards from "@/components/PremiumCards";

const navLinks = ["HOME", "ABOUT", "SERVICES", "CONTACT"];

const features = [
  {
    icon: <CrystalBallIcon />,
    title: "Mystical Guidance",
    description: "Expert guidance in the mystical arts",
  },
  {
    icon: <ArcaneBookIcon />,
    title: "Arcane Knowledge",
    description: "Explore ancient and powerful spells",
  },
  {
    icon: <MagicWandIcon />,
    title: "Enchanting Experiences",
    description: "Experience the wonders of magic",
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-[#e5d1b0]">
      <HeroScrollSection>
        <header className="relative z-10 flex w-full items-center justify-between px-[7%] pt-10 pb-6">
          <nav className="flex items-center gap-[30px]">
            {navLinks.map((link) => (
              <a
                key={link}
                href={link === "HOME" ? "/" : `/${link.toLowerCase()}`}
                className="text-[13px] font-normal uppercase tracking-[0.12em] text-[#d4af37] transition-opacity hover:opacity-80"
              >
                {link}
              </a>
            ))}
          </nav>
          <a
            href="/about"
            className="border border-[#d4af37] px-[25px] py-[10px] text-[13px] uppercase tracking-[0.12em] text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
          >
            GET STARTED
          </a>
        </header>

        <main className="relative z-10 flex flex-1 flex-col justify-between px-[7%]">
          <section className="flex flex-col justify-center pt-[6vh] pb-[8vh]">
            <h1 className="max-w-[620px] text-[clamp(2.75rem,5.5vw,4.5rem)] font-normal leading-[1.12] tracking-[0.02em] text-[#e5d1b0]">
              Unlock the Secrets
              <br />
              of Magic
            </h1>
            <p className="mt-6 max-w-[480px] text-[clamp(0.95rem,1.4vw,1.125rem)] leading-[1.65] tracking-[0.02em] text-[#e5d1b0]/90">
              Embark on a journey to discover the power
              <br />
              and mystery of the arcane.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="/services"
                className="gold-gradient-btn px-8 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-90"
              >
                EXPLORE NOW
              </a>
              <a
                href="/services"
                className="border border-[#d4af37] px-8 py-3.5 text-[13px] uppercase tracking-[0.14em] text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
              >
                OUR SERVICES
              </a>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-12 pb-14 pt-4 sm:grid-cols-3 sm:gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-start">
                <div className="mb-5">{feature.icon}</div>
                <h2 className="mb-2 text-[1.05rem] font-normal tracking-[0.04em] text-[#d4af37]">
                  {feature.title}
                </h2>
                <p className="text-[0.875rem] leading-relaxed tracking-[0.02em] text-[#c5a059]">
                  {feature.description}
                </p>
              </div>
            ))}
          </section>
        </main>
      </HeroScrollSection>
          {/* New premium sections directly below the hero */}
          <FeaturedGoldCollections />
          <LegacyExperience />
          <PremiumCards />
    </div>
  );
}
