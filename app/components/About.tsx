"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-fade",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
     className="w-full bg-white px-6 pt-8 pb-24 md:px-12 md:pt-16 md:pb-40"
    >
      <div className="mx-auto grid max-w-360 gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 className="about-fade invisible text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-none tracking-tight">
          About
        </h2>

        <div className="space-y-8">
          <p className="about-fade invisible text-2xl font-medium leading-snug md:text-4xl">
            I&apos;m Nifemi, a frontend engineer in Nigeria who builds fast,
            polished interfaces and focus on the details that most people only
            feel.
          </p>

          <div className="space-y-5 text-base leading-relaxed text-foreground/70 md:text-lg">
            <p className="about-fade invisible">
              I work with TypeScript, React and Next.js, and style everything
              with Tailwind CSS. Figma is where interfaces take shape before I
              build them. When a project needs real data behind it, I&apos;m
              comfortable on the backend too, with Node.js, Express, MongoDB
              and Supabase.
            </p>
            <p className="about-fade invisible">
              As a freelancer, I take projects from the first conversation to
              deployment: scoping what needs to be built, designing it,
              building it and putting it live. Clients deal with one person
              who understands the whole project, not a chain of handoffs.
            </p>
            <p className="about-fade invisible">
              I care about code that is typed, readable and easy to change, and
              about interfaces that feel considered instead of assembled.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}