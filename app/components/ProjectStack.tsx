"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const images = [
  { src: "/project-1.png", alt: "Project 1 screenshot" },
  { src: "/project-2.png", alt: "Project 2 screenshot" },
  { src: "/project-3.png", alt: "Project 3 screenshot" },
];

const buttons = [
  { label: "View projects", href: "/projects", external: false, primary: true },
  {
    label: "GitHub",
    href: "https://github.com/Nifemi101",
    external: true,
    primary: false,
  },
];

// Px of each earlier image that stays visible above the next one
const PEEK = 48;

export default function ProjectStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = cardsRef.current.slice(1);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(cards.length + 0.5) * 150}%`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card) => {
        tl.fromTo(
          card,
          { y: () => window.innerHeight },
          { y: 0, ease: "power2.inOut", duration: 1 }
        );
      });

      tl.fromTo(
        buttonsRef.current,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.5 }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative flex h-svh w-full flex-col items-center justify-center gap-6 overflow-hidden bg-white pb-40 md:pb-64 lg:pb-0"
      >
      <div
        className="relative w-[94vw] md:w-[min(88vw,1100px,calc((100svh_-_14rem)*2.255))]"
        style={{ paddingBottom: (images.length - 1) * PEEK }}
      >
        {images.map((image, i) => (
          <div
            key={image.src}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className={`aspect-[3/2] w-full overflow-hidden rounded-[2rem] border-[6px] border-white md:aspect-[1362/604] ${
              i === 0 ? "relative" : "absolute left-0"
            }`}
            style={{ top: i === 0 ? undefined : i * PEEK }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1250px) 1100px, (min-width: 768px) 88vw, 94vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div
        ref={buttonsRef}
        className="invisible flex flex-wrap items-center justify-center gap-3 md:gap-4"
      >
        {buttons.map((button) => (
          <Link
            key={button.label}
            href={button.href}
            target={button.external ? "_blank" : undefined}
            rel={button.external ? "noopener noreferrer" : undefined}
            className={`rounded-2xl border-2 border-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors md:px-7 md:py-3 md:text-sm ${
              button.primary
                ? "bg-foreground text-background hover:bg-transparent hover:text-foreground"
                : "bg-transparent text-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            {button.label}
          </Link>
        ))}
      </div>
    </section>
  );
}