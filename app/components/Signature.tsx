"use client";

import { useRef } from "react";
import {
  useScroll,
  useTransform,
  motion,
  type MotionValue,
} from "framer-motion";

const NAME = "OLUWANIFEMI";

function Letter({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block text-black">
      {char}
    </motion.span>
  );
}

export default function ScrollingName() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  return (
    <section
      ref={ref}
      // w-full instead of w-screen, so the section is never wider than the page
      className="relative flex w-full items-center justify-center overflow-hidden pt-4 pb-24"
    >
      {/* 
        Adjusted the text sizing here:
        text-[16vw] applies to mobile
        md:text-[14vw] applies to tablets/desktop
      */}
      <h1 className="flex justify-center whitespace-nowrap font-lobster font-bold text-[15vw] md:text-[14vw] leading-none tracking-tight select-none">
        {NAME.split("").map((char, i) => {
          const start = i / NAME.length;
          const end = start + 1 / NAME.length;

          return (
            <Letter
              key={i}
              char={char}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </h1>
    </section>
  );
}