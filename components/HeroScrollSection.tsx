"use client";

import { useRef, type ReactNode } from "react";
import { useScroll } from "framer-motion";
import { HeroScrollCanvas } from "@/components/HeroScrollCanvas";

type HeroScrollSectionProps = {
  children: ReactNode;
};

export function HeroScrollSection({ children }: HeroScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <HeroScrollCanvas scrollProgress={scrollYProgress} />
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </div>
    </div>
  );
}
