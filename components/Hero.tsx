import Link from "next/link";
import { ArrowUpRight, Link2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-60px)] max-w-3xl flex-col items-center justify-between px-4 py-5 sm:px-6 sm:py-7">
      {/* 1. Headline Block */}
      <div className="relative mt-1 flex flex-col items-center text-center sm:mt-2">
        {/* Subtle Top-Left Accent Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className="absolute -left-5 -top-3 h-5 w-5 text-neutral-400 sm:-left-8 sm:-top-4 sm:h-6 sm:w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M12 25L5 22" />
          <path d="M17 17L11 10" />
          <path d="M25 13L23 5" />
        </svg>

        <h1 className="text-2xl font-semibold leading-[1.24] tracking-[-0.02em] text-[#0A0A0A] sm:text-[34px] sm:leading-[1.2]">
          <span className="block">Where Curiosity Meets</span>
          <span className="mt-0.5 block">the Challenge of</span>
          <span className="relative mt-0.5 inline-block">
            Building Products.
            <svg
              aria-hidden="true"
              viewBox="0 0 240 10"
              fill="none"
              className="mx-auto mt-1 h-2 w-36 text-[#0A0A0A] sm:w-48"
            >
              <path
                d="M2 7.5C65 2.5 175 2.5 238 7.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtle Right Sparkle Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="absolute -right-4 bottom-4 h-5 w-5 text-neutral-400 sm:-right-8 sm:bottom-5 sm:h-6 sm:w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M19 4C19 10 20.5 11.5 26.5 11.5C20.5 11.5 19 13 19 19C19 13 17.5 11.5 11.5 11.5C17.5 11.5 19 10 19 4Z" />
          <path d="M8.5 19.5C8.5 22.5 9.3 23.3 12.3 23.3C9.3 23.3 8.5 24.1 8.5 27.1C8.5 24.1 7.7 23.3 4.7 23.3C7.7 23.3 8.5 22.5 8.5 19.5Z" />
        </svg>

        <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-[#525252] sm:text-[15px]">
          I design, develop and build practical solutions that solve real problems and create value for businesses.
        </p>
      </div>

      {/* 2. Two Connected Boxes: Development <-> Intelligence */}
      <div className="my-3 flex w-full items-stretch justify-center sm:my-4">
        {/* Left Card: Development */}
        <div className="flex-1 border border-[#0A0A0A] bg-white p-4 text-left sm:p-5">
          <div className="mb-2 font-mono text-sm font-medium text-[#0A0A0A] sm:text-base">
            &lt;/&gt;
          </div>
          <h2 className="text-base font-semibold tracking-[-0.01em] text-[#0A0A0A] sm:text-lg">
            Development
          </h2>
          <p className="mt-1 text-xs font-normal leading-relaxed text-[#525252] sm:text-sm">
            Build reliable, scalable and user-friendly digital products.
          </p>
        </div>

        {/* Center Connector Line + Link Square */}
        <div className="flex items-center">
          <div className="h-[1px] w-2 bg-[#0A0A0A] sm:w-4" />
          <div className="flex h-8 w-8 items-center justify-center border border-[#0A0A0A] bg-white text-[#0A0A0A] sm:h-9 sm:w-9">
            <Link2 className="h-3.5 w-3.5 -rotate-45 stroke-[1.8] sm:h-4 sm:w-4" />
          </div>
          <div className="h-[1px] w-2 bg-[#0A0A0A] sm:w-4" />
        </div>

        {/* Right Card: Intelligence */}
        <div className="flex-1 border border-[#0A0A0A] bg-white p-4 text-left sm:p-5">
          <div className="mb-2 text-[#0A0A0A]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            >
              <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
              <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
              <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
              <path d="M12 18v-5" />
            </svg>
          </div>
          <h2 className="text-base font-semibold tracking-[-0.01em] text-[#0A0A0A] sm:text-lg">
            Intelligence
          </h2>
          <p className="mt-1 text-xs font-normal leading-relaxed text-[#525252] sm:text-sm">
            Add AI to automate workflows, extract insights and solve real-world problems.
          </p>
        </div>
      </div>

      {/* 3. Callout Prompt */}
      <div className="relative flex items-center justify-center px-7 text-center sm:px-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 40"
          fill="none"
          className="absolute left-0 top-1/2 h-7 w-6 -translate-y-1/2 text-neutral-400 sm:h-8 sm:w-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 4C5 11 5 27 20 33" />
          <path d="M14 28.5L20.5 33L14 36.5" />
        </svg>

        <div>
          <p className="max-w-xs text-sm font-medium leading-snug text-[#0A0A0A] sm:max-w-md sm:text-base">
            Explore my projects to see the ideas I&apos;ve turned into real, working solutions.
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 8"
            fill="none"
            className="mx-auto mt-1 h-1.5 w-32 text-neutral-400 sm:w-44"
          >
            <path
              d="M2 6C60 2 140 2 198 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400 sm:h-6 sm:w-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M7 13L12 6" />
          <path d="M13 18L22 13" />
          <path d="M15 24L24 23" />
        </svg>
      </div>

      {/* 4. Action Buttons */}
      <div className="mt-3 grid w-full grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
        <Link
          href="#projects"
          className="flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#0A0A0A] bg-white px-4 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-neutral-50 sm:h-11"
        >
          <span>Projects</span>
          <ArrowUpRight className="h-4 w-4 stroke-[1.9]" />
        </Link>

        <Link
          href="#connect"
          className="flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#FF5A1F] bg-[#FF5A1F] px-4 text-sm font-medium text-white transition-opacity hover:opacity-95 sm:h-11"
        >
          <span>Connect</span>
          <Link2 className="h-4 w-4 -rotate-45 stroke-[1.9]" />
        </Link>
      </div>
    </section>
  );
}