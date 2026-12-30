"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const STACK_GROUPS = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Fast, responsive interfaces built with modern component architecture.",
    accent: "var(--burnt-orange)",
    items: [
      {
        name: "React",
        role: "UI library",
        glyph: "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M12 2a10 10 0 0 0 0 20",
      },
      {
        name: "Next.js",
        role: "App Router & SSR",
        glyph: "M9 18V6l9 12V6",
      },
      {
        name: "Tailwind CSS",
        role: "Utility-first styling",
        glyph: "M4 12c2-4 5-4 8 0s6 4 8 0",
      },
      {
        name: "TypeScript",
        role: "Type-safe code",
        glyph: "M4 6h16v12H4zM8 10h4M10 10v4M14 14h2a1 1 0 0 0 0-2h-1a1 1 0 0 1 0-2h2",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Secure business logic, REST endpoints, and server-side workflows.",
    accent: "var(--foreground)",
    items: [
      {
        name: "Node.js",
        role: "Server runtime",
        glyph: "M12 2l8 4.5v11L12 22l-8-4.5v-11z",
      },
      {
        name: "Python",
        role: "APIs & scripts",
        glyph: "M12 2C7 2 7 5 7 5v3h5v1H5s-3 0-3 5 3 5 3 5h3v-3s0-3 3-3h5s3 0 3-3V5s0-3-7-3z",
      },
      {
        name: "PHP",
        role: "Web & WordPress",
        glyph: "M3 12c0-4 4-6 9-6s9 2 9 6-4 6-9 6-9-2-9-6z",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Reliable data storage that scales cleanly as your traffic grows.",
    accent: "var(--amber)",
    items: [
      {
        name: "PostgreSQL",
        role: "Relational SQL",
        glyph: "M4 6c0-2 16-2 16 0v12c0 2-16 2-16 0zM4 12c0 2 16 2 16 0",
      },
      {
        name: "MongoDB",
        role: "NoSQL documents",
        glyph: "M12 2c4 5 5 10 0 18-5-8-4-13 0-18z",
      },
      {
        name: "MySQL",
        role: "Structured data",
        glyph: "M4 7c0-2 16-2 16 0M4 12c0 2 16 2 16 0M4 17c0 2 16 2 16 0",
      },
    ],
  },
];

const EXTRAS = [
  "Reusable components",
  "Scalable architecture",
  "Database integration",
  "API integration",
  "AI automation",
];

const SCENES = ["ask", "custom", "wordpress"] as const;
type Scene = (typeof SCENES)[number];
const LABELS: Record<Scene, string> = {
  ask: "Which one?",
  custom: "Custom",
  wordpress: "WordPress",
};

const CSS = `
@keyframes ts-rise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes ts-pulse-glow {
  0%, 100% { opacity: 0.45; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.12); }
}
.ts-rise { animation: ts-rise 0.45s cubic-bezier(.2,.7,.2,1) both; }
.ts-glow { animation: ts-pulse-glow 3s ease-in-out infinite; transform-origin: center; }

/* Embossed / raised tactile surfaces */
.ts-emboss-card {
  background: linear-gradient(160deg, #ffffff 0%, #f8fafc 100%);
  box-shadow:
    inset 0 1.5px 0 0 rgba(255, 255, 255, 0.95),
    inset 0 -2px 4px 0 rgba(31, 44, 60, 0.06),
    0 10px 24px -8px rgba(31, 44, 60, 0.14),
    0 2px 4px -1px rgba(31, 44, 60, 0.08);
}
.ts-emboss-card-active {
  background: linear-gradient(160deg, #ffffff 0%, #fffaf5 100%);
  box-shadow:
    inset 0 1.5px 0 0 rgba(255, 255, 255, 1),
    inset 0 -2px 5px 0 rgba(194, 100, 69, 0.12),
    0 16px 32px -10px rgba(194, 100, 69, 0.22),
    0 4px 10px -2px rgba(31, 44, 60, 0.12);
}
.ts-emboss-tile {
  background: linear-gradient(180deg, #ffffff 0%, #f4f6f8 100%);
  box-shadow:
    inset 0 1px 0 0 rgba(255, 255, 255, 0.95),
    inset 0 -1.5px 2px 0 rgba(31, 44, 60, 0.08),
    0 4px 10px -4px rgba(31, 44, 60, 0.14);
}
.ts-emboss-pill {
  background: linear-gradient(180deg, #ffffff 0%, #f6f8fa 100%);
  box-shadow:
    inset 0 1px 0 0 rgba(255, 255, 255, 0.95),
    0 4px 12px -6px rgba(31, 44, 60, 0.18);
}
.ts-font-heading {
  font-family: var(--font-display, var(--font-sans, inherit));
}
.ts-font-body {
  font-family: var(--font-sans, inherit);
}
@media (prefers-reduced-motion: reduce) {
  .ts-rise, .ts-glow { animation: none; }
}
`;

export default function TechStackSection() {
  const ref = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<Scene>("ask");
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeGroup, setActiveGroup] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = SCENES[(SCENES.indexOf(scene) + 1) % SCENES.length];
    const timer = setTimeout(() => setScene(next), scene === "ask" ? 4500 : 6500);
    return () => clearTimeout(timer);
  }, [scene, visible, paused]);

  const themeVars = {
    "--burnt-orange": "#C26445",
    "--amber": "#F2B544",
    "--background": "#FFFFFF",
    "--foreground": "#1F2C3C",
  } as CSSProperties;

  return (
    <section
      ref={ref}
      aria-labelledby="tech-heading"
      style={themeVars}
      className="ts-font-body bg-[var(--background)] px-4 py-16 text-[var(--foreground)] sm:px-6 lg:px-8 lg:py-24"
    >
      <style>{CSS}</style>
      <div className="mx-auto max-w-[1280px]">
        {/* Header */}
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="tech-heading"
            className="ts-font-heading text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            The technologies behind your website
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
            Custom or WordPress, built with the right tools for your business.
          </p>
        </header>

        {/* Embossed Bento Grid on White Background */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Top-Left (spans 2 cols): Separated Embossed Tech Stack Groups */}
          <div className="ts-emboss-card relative overflow-hidden rounded-2xl border border-[var(--foreground)]/12 p-6 sm:p-8 lg:col-span-2">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--amber)]/12 blur-3xl" />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="ts-font-heading text-xl font-semibold text-[var(--foreground)]">
                    Our Technology Stack
                  </h3>
                  <p className="mt-1 text-sm text-[var(--foreground)]/70">
                    Each layer separated for clarity—click a category to highlight.
                  </p>
                </div>
                <div className="ts-emboss-pill flex flex-wrap gap-1.5 rounded-full border border-[var(--foreground)]/10 p-1">
                  {STACK_GROUPS.map((group, idx) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveGroup(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        activeGroup === idx
                          ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm"
                          : "text-[var(--foreground)]/70 hover:text-[var(--foreground)]"
                      }`}
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Individual Embossed Stack Cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STACK_GROUPS.map((group, gIdx) => {
                  const isFocused = activeGroup === gIdx;
                  return (
                    <div
                      key={group.id}
                      onMouseEnter={() => setActiveGroup(gIdx)}
                      className={`rounded-xl border p-4 transition-all duration-300 ${
                        isFocused
                          ? "ts-emboss-card-active -translate-y-0.5 border-[var(--burnt-orange)]"
                          : "ts-emboss-card border-[var(--foreground)]/10"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: group.accent }}
                        />
                        <h4 className="ts-font-heading text-sm font-bold text-[var(--foreground)]">
                          {group.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--foreground)]/65">
                        {group.description}
                      </p>

                      {/* Separate embossed tech rows */}
                      <ul className="mt-4 space-y-2">
                        {group.items.map((tech) => (
                          <li
                            key={tech.name}
                            className="ts-emboss-tile flex items-center gap-2.5 rounded-lg border border-[var(--foreground)]/10 px-2.5 py-2"
                          >
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--background)] shadow-sm"
                              style={{ backgroundColor: group.accent }}
                            >
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                                aria-hidden="true"
                              >
                                <path d={tech.glyph} />
                              </svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[var(--foreground)]">
                                {tech.name}
                              </p>
                              <p className="truncate text-[10px] text-[var(--foreground)]/60">
                                {tech.role}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top-Right (1 col): Scalable Architecture */}
          <div className="ts-emboss-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--foreground)]/12 p-6 sm:p-8">
            <div className="flex flex-1 flex-col items-center justify-center py-4">
              <div className="ts-emboss-pill mb-4 rounded-full border border-[var(--amber)]/60 px-3 py-1 text-xs font-semibold text-[var(--foreground)]">
                +200 integrations
              </div>
              <svg viewBox="0 0 260 80" className="w-full max-w-[240px]" aria-hidden="true">
                <defs>
                  <linearGradient id="axel-line-emboss" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#1F2C3C" />
                    <stop offset="50%" stopColor="#C26445" />
                    <stop offset="100%" stopColor="#F2B544" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 55 C 40 55, 55 20, 95 25 S 145 70, 185 45 S 225 25, 260 35"
                  fill="none"
                  stroke="url(#axel-line-emboss)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="148" cy="54" r="4.5" fill="var(--burnt-orange)" className="ts-glow" />
                <circle cx="148" cy="54" r="10" fill="var(--amber)" opacity="0.3" className="ts-glow" />
              </svg>
            </div>
            <div>
              <h3 className="ts-font-heading text-lg font-semibold text-[var(--foreground)]">
                Scalable architecture
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
                Reliable storage and APIs that grow seamlessly alongside your
                business traffic.
              </p>
            </div>
          </div>

          {/* Bottom-Left (1 col): Advanced AI with Python */}
          <div className="ts-emboss-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--foreground)]/12 p-6 sm:p-8">
            <div className="flex flex-1 flex-col items-center justify-center py-6">
              <div className="flex items-center justify-center gap-4">
                <span className="ts-emboss-tile flex h-11 w-11 items-center justify-center rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                <span className="ts-emboss-card-active flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--amber)] text-[var(--foreground)]">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
                  </svg>
                </span>
                <span className="ts-emboss-tile flex h-11 w-11 items-center justify-center rounded-full border border-[var(--burnt-orange)]/35 text-[var(--burnt-orange)]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </span>
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                {["Python", "FastAPI", "AI models"].map((tag) => (
                  <span
                    key={tag}
                    className="ts-emboss-pill rounded-full border border-[var(--amber)]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--foreground)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="ts-font-heading text-lg font-semibold text-[var(--foreground)]">
                Advanced AI with Python
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
                Smart assistants, predictions, and FastAPI automation tailored
                to your workflow.
              </p>
            </div>
          </div>

          {/* Bottom-Center (1 col): Custom vs WordPress Toggle */}
          <div
            className="ts-emboss-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--foreground)]/12 p-6 sm:p-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="mb-4 flex justify-center gap-2">
              {SCENES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={scene === s}
                  onClick={() => {
                    setScene(s);
                    setPaused(true);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    scene === s
                      ? "bg-[var(--burnt-orange)] text-[var(--background)] shadow-sm"
                      : "ts-emboss-tile text-[var(--foreground)]/75 hover:text-[var(--foreground)]"
                  }`}
                >
                  {LABELS[s]}
                </button>
              ))}
            </div>

            <div className="my-auto flex flex-col gap-2.5 py-2">
              {scene === "ask" && (
                <div key="ask" className="ts-rise space-y-2.5">
                  <div className="ts-emboss-tile ml-2 w-fit rounded-lg border border-[var(--foreground)]/15 px-3 py-1.5 text-xs font-semibold text-[var(--foreground)]">
                    Custom build
                  </div>
                  <div className="ts-emboss-tile mx-auto w-fit rounded-lg border border-[var(--burnt-orange)]/50 px-3 py-1.5 text-xs font-semibold text-[var(--burnt-orange)]">
                    Workflow &amp; APIs
                  </div>
                  <div className="ts-emboss-tile ml-auto mr-2 w-fit rounded-lg border border-[var(--amber)]/60 px-3 py-1.5 text-xs font-semibold text-[var(--foreground)]">
                    WordPress CMS
                  </div>
                </div>
              )}

              {scene === "custom" && (
                <div key="custom" className="ts-emboss-tile ts-rise rounded-xl border border-[var(--burnt-orange)]/40 p-3.5 text-xs">
                  <p className="font-bold text-[var(--foreground)]">yourbusiness.com</p>
                  <p className="mt-1 text-[var(--foreground)]/70">Custom design &amp; workflow</p>
                  <div className="mt-2.5 flex gap-1.5">
                    {["Services", "Bookings", "Payments"].map((c) => (
                      <span
                        key={c}
                        className="rounded bg-[var(--foreground)] px-2 py-1 text-[10px] font-medium text-[var(--background)]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {scene === "wordpress" && (
                <div key="wordpress" className="ts-emboss-tile ts-rise rounded-xl border border-[var(--amber)]/60 p-3.5 text-xs">
                  <p className="font-bold text-[var(--foreground)]">yourbusiness.com/wp-admin</p>
                  <p className="mt-1 text-[var(--foreground)]/70">Easy editing &amp; WooCommerce</p>
                  <div className="mt-2.5 flex gap-1.5">
                    {["Pages", "Plugins", "SEO"].map((c) => (
                      <span
                        key={c}
                        className="rounded bg-[var(--burnt-orange)] px-2 py-1 text-[10px] font-medium text-[var(--background)]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4">
              <h3 className="ts-font-heading text-lg font-semibold text-[var(--foreground)]">
                Custom or WordPress
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
                Tailored web apps built from scratch or easy-to-manage
                WordPress sites.
              </p>
            </div>
          </div>

          {/* Bottom-Right (1 col): Speed & SEO */}
          <div className="ts-emboss-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--foreground)]/12 p-6 sm:p-8">
            <div className="flex flex-1 flex-col items-center justify-center py-4 text-center">
              <span className="ts-emboss-tile flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--burnt-orange)]/30 text-[var(--burnt-orange)]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />
                </svg>
              </span>
              <p className="mt-3 text-xs font-semibold text-[var(--foreground)]">
                Core Web Vitals
              </p>
              <p className="mt-0.5 text-xs text-[var(--foreground)]/65">
                Performance score •{" "}
                <span className="font-bold text-[var(--burnt-orange)]">99/100</span>
              </p>
              <svg viewBox="0 0 220 50" className="mt-4 w-full max-w-[200px]" aria-hidden="true">
                <path
                  d="M0 40 Q 30 35, 50 38 T 100 22 T 155 28 T 220 8"
                  fill="none"
                  stroke="var(--burnt-orange)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <h3 className="ts-font-heading text-lg font-semibold text-[var(--foreground)]">
                Built for speed &amp; SEO
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
                Clean code, reusable components, and fast load times that
                convert visitors.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}