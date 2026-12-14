"use client";

import { useState } from "react";
import {
  Terminal,
  Code2,
  Brain,
  Database,
  Layers,
  Settings,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Atom,
  Zap,
  Cpu,
  Server,
  Cloud,
  GitBranch,
  Box,
} from "lucide-react";

type SkillCategoryId = "development" | "ai" | "database" | "tools";

interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  description: string;
  skills: { name: string; badge?: string }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "development",
    label: "Development",
    description: "Build modern, scalable and user-friendly web applications.",
    skills: [
      { name: "React" },
      { name: "Next.js", badge: "N" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "JavaScript", badge: "JS" },
      { name: "TypeScript", badge: "TS" },
    ],
  },
  {
    id: "ai",
    label: "AI Engineering",
    description: "Integrate LLMs, RAG pipelines and intelligent automation into products.",
    skills: [
      { name: "API's", badge: "AI" },
      { name: "RAG Systems" },
      { name: "Vector DBs" },
      { name: "Prompt Eng" },
      { name: "AI Agents" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Design reliable schemas, caching layers and high-speed data stores.",
    skills: [
      { name: "PostgreSQL" },
      { name: "Prisma 8", badge: "P8" },
      { name: "SQLAlchemy" },
      { name: "Redis" },
      { name: "Neon DB" },
      { name: "SQL" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Deploy, proxy, monitor and ship production systems with confidence.",
    skills: [
      { name: "Docker" },
      { name: "Git & GitHub" },
      { name: "NGINX" },
      { name: "Linux" },
      { name: "Vercel" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com", key: "github" },
  { label: "X (Twitter)", href: "https://x.com", key: "x" },
  { label: "Reddit", href: "https://reddit.com", key: "reddit" },
  { label: "LinkedIn", href: "https://linkedin.com", key: "linkedin" },
  { label: "YouTube", href: "https://youtube.com", key: "youtube" },
];

function CategoryIcon({
  id,
  className = "h-4 w-4 stroke-[1.8]",
}: {
  id: SkillCategoryId;
  className?: string;
}) {
  if (id === "development") return <Code2 className={className} />;
  if (id === "ai") return <Brain className={className} />;
  if (id === "database") return <Database className={className} />;
  return <Layers className={className} />;
}

function SkillPillIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  if (key.includes("react")) return <Atom className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("fastapi")) return <Zap className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("python")) return <Code2 className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("postgres") || key.includes("sql") || key.includes("neon"))
    return <Database className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("redis")) return <Layers className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("langchain") || key.includes("rag") || key.includes("agent") || key.includes("prompt"))
    return <Brain className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("docker")) return <Box className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("git")) return <GitBranch className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("vercel"))
    return <Cloud className="h-3.5 w-3.5 stroke-[1.8]" />;
  if (key.includes("nginx") || key.includes("linux"))
    return <Server className="h-3.5 w-3.5 stroke-[1.8]" />;
  return <Cpu className="h-3.5 w-3.5 stroke-[1.8]" />;
}

function SocialIcon({ type }: { type: string }) {
  switch (type) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.8 11.33c.04.21.06.43.06.67 0 2.76-3.13 5-7 5s-7-2.24-7-5c0-.24.02-.46.06-.67-.54-.27-.91-.82-.91-1.46 0-.9.73-1.63 1.63-1.63.44 0 .84.18 1.13.46 1.13-.78 2.67-1.28 4.38-1.34l.94-4.23c.06-.28.33-.46.61-.4l2.97.66c.24-.46.72-.78 1.28-.78.8 0 1.45.65 1.45 1.45s-.65 1.45-1.45 1.45c-.77 0-1.4-.6-1.44-1.36l-2.46-.55-.78 3.51c1.67.08 3.18.58 4.29 1.35.29-.28.69-.46 1.13-.46.9 0 1.63.73 1.63 1.63 0 .64-.37 1.19-.91 1.46zM8.75 13c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25S10 14.94 10 14.25 9.44 13 8.75 13zm6.5 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25S15.94 13 15.25 13zm-5.63 3.68c-.21-.21-.21-.55 0-.76.21-.21.55-.21.76 0 .74.74 2.5.74 3.24 0 .21-.21.55-.21.76 0 .21.21.21.55 0 .76-1.15 1.15-3.61 1.15-4.76 0z" />
        </svg>
      );
    case "linkedin":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#0A0A0A] text-[10px] font-bold leading-none text-white">
          in
        </span>
      );
    case "youtube":
      return (
        <span className="inline-flex h-3.5 w-4.5 items-center justify-center rounded-[3px] bg-[#0A0A0A] text-white">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      );
    default:
      return null;
  }
}

export default function SkillsAndConnect() {
  const [activeId, setActiveId] = useState<SkillCategoryId>("development");
  const [copied, setCopied] = useState(false);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];

  const email = "uttam@example.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="connect"
      className="mx-auto flex min-h-[100dvh] w-full max-w-4xl flex-col justify-between px-4 py-4 sm:px-6 sm:py-5"
    >
      {/* Top Divider */}
      <div className="h-[1px] w-full bg-[#0A0A0A]" />

      {/* =========================================================
          PART 1: SKILLS SECTION
         ========================================================= */}
      <div id="skills" className="py-3 sm:py-4">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-8 items-center justify-center rounded-md border border-[#0A0A0A] bg-white text-[#0A0A0A]">
              <Terminal className="h-4 w-4 stroke-2" />
            </span>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#0A0A0A] sm:text-2xl">
              What I Use !
            </h2>
          </div>
          <p className="mt-1 text-xs font-normal text-[#525252] sm:text-sm">
            The tools and technologies I use to design, build and ship products.
          </p>
          <div className="mt-2 h-[1.5px] w-12 bg-[#0A0A0A]" />
        </div>

        {/* Interactive Keycap Cluster + Key Rail + Detail Card */}
        <div className="mt-4 grid grid-cols-1 items-center gap-4 md:grid-cols-[175px_auto_1fr] md:gap-5">
          {/* 1. Isometric Tactile 2x2 Keycap Pad */}
          <div className="relative mx-auto flex h-36 w-44 items-center justify-center select-none">
            {/* Subtle Dashed Orbit & Sparkles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 150"
              className="pointer-events-none absolute inset-0 h-full w-full text-neutral-400"
              fill="none"
            >
              <ellipse
                cx="90"
                cy="75"
                rx="74"
                ry="46"
                transform="rotate(-24 90 75)"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <path
                d="M24 30C24 34 25 35 29 35C25 35 24 36 24 40C24 36 23 35 19 35C23 35 24 34 24 30Z"
                fill="#0A0A0A"
              />
              <path
                d="M148 118C148 122 149 123 153 123C149 123 148 124 148 128C148 124 147 123 143 123C147 123 148 122 148 118Z"
                stroke="#0A0A0A"
                strokeWidth="1.3"
              />
            </svg>

            {/* 2x2 Tilted Keycap Base */}
            <div className="relative -rotate-12 rounded-xl border-2 border-[#0A0A0A] bg-neutral-200 p-1.5 shadow-[0_5px_0_0_#0A0A0A]">
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "development", icon: Code2, label: "Development" },
                    { id: "ai", icon: Brain, label: "AI Engineering" },
                    { id: "database", icon: Database, label: "Database" },
                    { id: "tools", icon: Layers, label: "Tools" },
                  ] as const
                ).map((keyItem) => {
                  const Icon = keyItem.icon;
                  const isSelected = activeId === keyItem.id;
                  return (
                    <button
                      key={keyItem.id}
                      type="button"
                      onClick={() => setActiveId(keyItem.id)}
                      aria-label={keyItem.label}
                      title={keyItem.label}
                      className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[#0A0A0A] transition-all duration-150 ${
                        isSelected
                          ? "translate-y-[3px] bg-[#FF5A1F] text-white shadow-[0_1px_0_0_#0A0A0A]"
                          : "bg-white text-[#0A0A0A] shadow-[0_4px_0_0_#0A0A0A] hover:-translate-y-[1px] hover:bg-neutral-50 active:translate-y-[3px] active:shadow-[0_1px_0_0_#0A0A0A]"
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Connected Key Rail (Horizontal on mobile, Vertical on desktop) */}
          <div className="relative flex items-center justify-center md:flex-col">
            {/* Connector Line */}
            <div
              aria-hidden="true"
              className="absolute h-[1px] w-4/5 bg-[#0A0A0A] md:left-0 md:h-4/5 md:w-[1px]"
            />

            <div className="relative z-10 flex items-center gap-2.5 md:flex-col md:gap-2 md:pl-3">
              {SKILL_CATEGORIES.map((cat) => {
                const isSelected = activeId === cat.id;
                return (
                  <div key={cat.id} className="relative flex items-center">
                    {/* Horizontal tick from vertical spine on desktop */}
                    <span
                      aria-hidden="true"
                      className="hidden md:block md:h-[1px] md:w-2.5 md:bg-[#0A0A0A]"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveId(cat.id)}
                      aria-label={cat.label}
                      title={cat.label}
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#0A0A0A] transition-all duration-150 ${
                        isSelected
                          ? "scale-105 bg-[#0A0A0A] text-white "
                          : "bg-white text-[#0A0A0A] hover:bg-neutral-100 active:translate-y-[2px]"
                      }`}
                    >
                      <CategoryIcon id={cat.id} className="h-4 w-4 stroke-[1.8]" />
                    </button>
                    {/* Active Notch Pointer into Right Card (Desktop) */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block md:h-[2px] md:w-3 md:bg-[#0A0A0A]"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Active Category Display Box */}
          <div
            key={activeCategory.id}
            className="rounded-xl border border-[#0A0A0A] bg-white p-4 transition-all duration-200 sm:p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-neutral-50 text-[#0A0A0A]">
                <CategoryIcon
                  id={activeCategory.id}
                  className="h-5 w-5 stroke-[1.8]"
                />
              </div>

              <div className="h-9 w-[1px] bg-[#0A0A0A]/70" />

              <div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#0A0A0A] sm:text-xl">
                  {activeCategory.label}
                </h3>
                <p className="text-xs font-normal leading-snug text-[#525252] sm:text-sm">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            <div className="my-3.5 h-[1px] w-full bg-[#0A0A0A]/80" />

            {/* Skill Badges Grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {activeCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0A0A0A]"
                >
                  {skill.badge ? (
                    <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-[3px] bg-[#0A0A0A] px-1 font-mono text-[10px] font-semibold text-white">
                      {skill.badge}
                    </span>
                  ) : (
                    <SkillPillIcon name={skill.name} />
                  )}
                  <span className="truncate">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Divider */}
      <div className="h-[1px] w-full bg-[#0A0A0A]" />

      {/* =========================================================
          PART 2: LET'S CONNECT SECTION
         ========================================================= */}
      <div className="py-3 sm:py-4">
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[210px_1fr_220px] md:gap-4">
          {/* Left: Heading + Subtext + Paper Plane Trail */}
          <div className="relative">
            {/* Paper Plane SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 45"
              fill="none"
              className="mb-1 ml-24 h-8 w-20 text-[#0A0A0A]"
            >
              <path
                d="M8 10L24 14L14 21L8 10Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M24 14L12 16"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M27 20C42 32 58 34 76 38"
                stroke="#737373"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            </svg>

            <div className="relative inline-block">
              <h2 className="text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A0A0A] sm:text-[28px]">
                Let&apos;s
                <br />
                Connect
              </h2>
              {/* Small Accent Burst Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="absolute -right-6 bottom-1 h-4 w-4 text-[#0A0A0A]"
              >
                <path d="M4 7L9 5" />
                <path d="M5 12L11 12" />
                <path d="M4 17L9 19" />
              </svg>
            </div>

            <div className="mt-2 h-[1.5px] w-11 bg-[#0A0A0A]" />

            <p className="mt-2 text-xs font-normal leading-relaxed text-[#525252]">
              Have an idea, a project or just want to talk tech? I&apos;d love to hear from you.
            </p>
          </div>

          {/* Center: Binder-Clipped "Get in Touch" Email Card */}
          <div className="relative mx-auto w-full max-w-xs pt-3">
            {/* Binder Clip SVG on Top */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2"
            >
              <svg
                width="34"
                height="28"
                viewBox="0 0 36 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 13V7C13 4.23858 15.2386 2 18 2C20.7614 2 23 4.23858 23 7V13"
                  stroke="#0A0A0A"
                  strokeWidth="1.8"
                />
                <path
                  d="M9 12H27L29 25H7L9 12Z"
                  fill="#0A0A0A"
                  stroke="#0A0A0A"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Top-Right Accent Burst */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              className="absolute -right-3 -top-1 h-5 w-5 text-[#0A0A0A]"
            >
              <path d="M6 12L9 5" />
              <path d="M12 15L18 9" />
              <path d="M15 20L22 18" />
            </svg>

            <div className="-rotate-2 rounded-xl border border-[#0A0A0A] bg-white p-4 shadow-[4px_4px_0px_0px_#e5e5e5]">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 stroke-[1.8] text-[#0A0A0A]" />
                <h3 className="text-base font-semibold text-[#0A0A0A]">
                  Get in Touch
                </h3>
              </div>

              <p className="mt-1 text-xs font-normal leading-snug text-[#525252]">
                The fastest way to reach me is via email.
              </p>

              {/* Dark Email Copy Bar */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 flex w-full cursor-pointer items-center justify-between rounded-md bg-[#FF5A1F] px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                title="Copy email address"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 stroke-[1.8]" />
                  <span className="truncate">{email}</span>
                </span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Vertical Node Tree of Social Links */}
          <div className="relative pl-4">
            {/* Vertical Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-1 top-4 w-[1px] bg-[#0A0A0A]"
            />

            <ul className="space-y-2">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label} className="relative flex items-center">
                  {/* Node Circle + Horizontal Connector */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[15px] h-2 w-2 rounded-full border border-[#0A0A0A] bg-white"
                  />
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-2.5 bg-[#0A0A0A]"
                  />

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between rounded-md border border-[#0A0A0A] bg-white px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-neutral-50 hover:text-[#FF5A1F]"
                  >
                    <span className="flex items-center gap-2">
                      <SocialIcon type={item.key} />
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="h-[1px] w-full bg-[#0A0A0A]" />
    </section>
  );
}