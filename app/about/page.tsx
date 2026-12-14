import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About | UTTAM.DEV",
  description:
    "Meet Uttam, a full-stack developer with an interest in AI engineering and building useful solutions for businesses.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100dvh-56px)] max-w-3xl items-center px-4 py-8 sm:min-h-[calc(100dvh-64px)] sm:px-6 sm:py-16">
        <section
          aria-labelledby="about-title"
          className="w-full min-w-0 border border-[#0A0A0A] bg-white p-5 sm:p-10"
        >
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
            <div
              role="img"
              aria-label="Initials placeholder for Uttam U's portrait"
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#0A0A0A] bg-[#FFF3ED] text-3xl font-semibold tracking-[-0.06em] text-[#FF5A1F] sm:h-32 sm:w-32 sm:text-4xl"
            >
              UU
            </div>

            <div className="min-w-0">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#737373]">
                A little about me
              </p>
              <h1
                id="about-title"
                className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#0A0A0A] sm:text-4xl"
              >
                Hi, I&apos;m Uttam.
              </h1>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#FF5A1F] sm:text-base">
                Full-stack developer · AI engineering
              </p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-7 text-[#525252] sm:mt-8 sm:text-left sm:text-lg sm:leading-8">
            I&apos;m a full-stack developer with a growing focus on AI
            engineering. I enjoy taking on real-world challenges and building
            thoughtful solutions that help businesses get better outcomes.
          </p>

          <div className="mt-8 border-t border-neutral-200 pt-5 sm:mt-10">
            <p className="font-mono text-sm font-medium text-[#0A0A0A]">
              Stay tuned — updating soon.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
