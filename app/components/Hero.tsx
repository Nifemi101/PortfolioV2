import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden lg:h-svh lg:min-h-150 lg:[container-type:size]">
      <Image
        src="/ribbon.png"
        alt=""
        width={1920}
        height={1080}
        priority
        sizes="100vw"
        className="absolute -top-[8%] right-[4%] hidden h-auto w-[min(152cqh,240cqw)] max-w-none lg:block"
      />

      <div className="relative z-10 flex flex-col px-6 pt-24 pb-6 md:px-12 lg:h-full lg:justify-end lg:pt-0 lg:pb-10">
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="text-[clamp(4.5rem,14vw,15rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
            <span className="block">Dev</span>
            <span className="block">Nifemi</span>
          </h1>

          <p className="pb-2 text-[10px] uppercase tracking-wide sm:text-xs md:text-sm">
            Frontend Engineer
          </p>
        </div>

        <p className="mt-10 text-center text-[10px] uppercase tracking-wide sm:text-xs md:mt-14 md:text-sm">
          TypeScript. React. NextJS. Figma
        </p>
      </div>
    </section>
  );
}