"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/about" },
    { label: "Connect", href: "/#connect" },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full bg-white/90 px-4 pt-3 backdrop-blur-sm sm:px-6 sm:pt-4">
        <div
          ref={menuRef}
          className="relative mx-auto flex h-11 max-w-3xl items-center justify-between border border-[#0A0A0A] bg-white px-3.5 sm:h-12 sm:px-5"
        >
        {/* Left: Brand Mark | UTTAM.DEV | Waving Hand */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link href="/" aria-label="Uttam Home" className="flex items-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#0A0A0A]"
            >
              <rect x="2" y="13" width="9" height="8" rx="1.5" fill="currentColor" />
              <rect x="13" y="3" width="9" height="8" rx="1.5" fill="currentColor" />
              <path
                d="M11 15L14 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </Link>

          <span className="h-4 w-[1px] bg-neutral-300" aria-hidden="true" />

          <Link
            href="/"
            className="font-mono text-xs font-medium tracking-wider text-[#0A0A0A]"
          >
            UTTAM U
          </Link>

          <span className="h-4 w-[1px] bg-neutral-300" aria-hidden="true" />

          <span
            className="animate-wave-pop text-[#0A0A0A]"
            role="img"
            aria-label="Waving hand"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
              <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
              <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
              <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              <path d="M3.5 9.5L2 8" />
              <path d="M5 6.5L4 4.5" />
            </svg>
          </span>
        </div>

        {/* Right: Hamburger Menu Button */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#0A0A0A] transition-opacity hover:opacity-65"
        >
          {menuOpen ? (
            <X className="h-5 w-5 stroke-[1.8]" />
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Clean Bordered Dropdown */}
        {menuOpen && (
          <nav className="absolute right-[-1px] top-[calc(100%+6px)] z-50 w-44 border border-[#0A0A0A] bg-white">
            <ul className="divide-y divide-neutral-200">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-neutral-50 hover:text-[#FF5A1F]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8] text-neutral-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        </div>
      </header>
      <div aria-hidden="true" className="h-14 sm:h-16" />
    </>
  );
}