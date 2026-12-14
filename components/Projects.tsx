"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projects";

const FILTER_TABS = ["All Work", "Full-Stack", "Applied AI", "B2B Platforms"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Work");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All Work") return PROJECTS_DATA;

    const match = PROJECTS_DATA.filter((p) => {
      const hay = `${p.category} ${p.techStack.join(" ")} ${p.title} ${p.intro}`.toLowerCase();
      if (activeFilter === "Full-Stack") {
        return hay.includes("full-stack") || hay.includes("react") || hay.includes("next") || hay.includes("fastapi");
      }
      if (activeFilter === "Applied AI") {
        return hay.includes("ai") || hay.includes("rag") || hay.includes("llm") || hay.includes("langchain");
      }
      if (activeFilter === "B2B Platforms") {
        return hay.includes("b2b") || hay.includes("logistics") || hay.includes("platform") || hay.includes("gateway");
      }
      return true;
    });

    return match.length > 0 ? match : PROJECTS_DATA;
  }, [activeFilter]);

  const safeIndex = currentIndex < filteredProjects.length ? currentIndex : 0;
  const current = filteredProjects[safeIndex];
  const total = filteredProjects.length;

  const handleSelectFilter = (tab: FilterTab) => {
    setActiveFilter(tab);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14"
    >
      {/* Eyebrow & Section Title */}
      <div>
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]">
          <span className="text-[#FF5A1F]">01</span> / SELECTED WORK
        </div>

        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-[32px]">
            Selected Projects
          </h2>

          {/* Counter Switcher: [< | 1 / 2 | >] */}
          <div className="inline-flex items-center divide-x divide-[#0A0A0A] rounded-md border border-[#0A0A0A] bg-white">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#0A0A0A] transition-colors hover:bg-neutral-100"
            >
              <ChevronLeft className="h-4 w-4 stroke-[1.8]" />
            </button>
            <span className="flex h-8 min-w-[62px] items-center justify-center px-3 font-mono text-xs font-medium text-[#0A0A0A]">
              {safeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#0A0A0A] transition-colors hover:bg-neutral-100"
            >
              <ChevronRight className="h-4 w-4 stroke-[1.8]" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleSelectFilter(tab)}
                className={`cursor-pointer border px-3.5 py-1 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                    : "border-neutral-300 bg-white text-[#525252] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Project Card */}
      <article className="mt-6 overflow-hidden rounded-xl border border-[#0A0A0A] bg-white">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#737373] sm:px-6 sm:text-[11px]">
          <span>
            <span className="text-[#FF5A1F]">
              {String(safeIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {current.category}
          </span>
        </div>

        {/* Colorful Preview Image */}
        <div className="border-b border-neutral-200 bg-neutral-100">
          <img
            src={current.imageUrl}
            alt={current.title}
            className="h-48 w-full object-cover sm:h-64"
          />
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-6">
          <div className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#737373]">
            FEATURED / {current.category}
          </div>

          <h3 className="mt-1 text-xl font-bold tracking-[-0.015em] text-[#0A0A0A] sm:text-2xl">
            {current.title}
          </h3>

          {/* Intro */}
          <p className="mt-1.5 text-sm font-normal leading-relaxed text-[#525252] sm:text-[15px]">
            {current.intro}
          </p>

          {/* Metric Banner */}
          <div className="mt-3.5 rounded-md border border-[#FF5A1F]/35 bg-[#FF5A1F]/8 px-3.5 py-2 text-xs font-medium text-[#FF5A1F] sm:text-[13px]">
            {current.metricBanner}
          </div>

          {/* 2 Main Points */}
          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#262626] sm:text-sm">
            {current.highlights.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A0A0A]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Tags */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {current.techStack.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#262626]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons: Case Study (redirects to /projects/[slug]) + Live */}
          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-neutral-200 pt-4 sm:grid-cols-2">
            <Link
              href={`/projects/${current.slug}`}
              className="flex h-10 items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-4 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-neutral-50 sm:h-11"
            >
              <span>Case Study</span>
              <ArrowRight className="h-4 w-4 stroke-[1.9]" />
            </Link>

            <a
              href={current.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#FF5A1F] bg-[#FF5A1F] px-4 text-sm font-medium text-white transition-opacity hover:opacity-95 sm:h-11"
            >
              <span>Live</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.9]" />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}