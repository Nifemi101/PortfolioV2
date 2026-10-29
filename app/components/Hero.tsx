import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden [--rw:min(152cqh,240cqw)] lg:h-svh lg:min-h-150 lg:[container-type:size]">
      <Image
        src="/ribbon.png"
        alt=""
        width={1920}
        height={1080}
        priority
        sizes="100vw"
        className="absolute -top-[8%] right-[4%] hidden h-auto w-[var(--rw)] max-w-none lg:block"
      />

      {/* Desktop label: follows the ribbon tail */}
      <p className="absolute z-10 hidden whitespace-nowrap text-sm uppercase tracking-wide lg:top-[calc(-8cqh_+_var(--rw)_*_0.54_+_14px)] lg:right-[calc(4cqw_+_var(--rw)_*_0.089_-_28px)] lg:block">
        Frontend Engineer
      </p>

      <div className="relative z-10 mx-auto flex w-full max-w-360 flex-col px-6 pt-24 pb-6 md:px-12 lg:h-full lg:justify-end lg:pt-0 lg:pb-10">
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-[clamp(4.5rem,14vw,15rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
            <span className="block">Dev</span>
            <span className="block">Nifemi</span>
          </h1>

          {/* Phone and tablet label: sits in the flow under the heading */}
          <p className="pb-2 text-[10px] uppercase tracking-wide sm:text-xs md:text-sm lg:hidden">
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