"use client";

import { useEffect, useRef, useState } from "react";

const STACK = [
  { title: "Frontend with React", text: "Fast, responsive interfaces your visitors enjoy using.", tags: ["React", "Next.js", "Tailwind CSS"], color: "#C26445", icon: "M3 5h18v12H3zM8 21h8M12 17v4" },
  { title: "Backend development", text: "Secure business logic and APIs that connect everything.", tags: ["Node.js", "Python", "PHP"], color: "#455A65", icon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01" },
  { title: "Databases", text: "Reliable storage that grows along with your business.", tags: ["MongoDB", "PostgreSQL", "MySQL"], color: "#1F2C3C", icon: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0" },
  { title: "Advanced AI with Python", text: "Smart assistants, predictions and automation.", tags: ["Python", "FastAPI", "AI models"], color: "#B7791F", icon: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" },
];

const EXTRAS = ["Reusable components", "Scalable architecture", "Database integration", "API integration", "AI automation"];

const SITES = {
  custom: {
    title: "Custom website",
    text: "Designed and coded around the way you work.",
    url: "yourbusiness.com",
    features: ["A design made only for you", "Features built to your workflow", "Connects to your other systems", "Ready to grow with your business"],
  },
  wordpress: {
    title: "WordPress website",
    text: "Easy to manage and quicker to launch.",
    url: "yourbusiness.com/wp-admin",
    features: ["Edit pages and blogs yourself", "Themes shaped to your brand", "Plugins for SEO and forms", "Online store with WooCommerce"],
  },
};

const SCENES = ["ask", "custom", "wordpress"] as const;
type Scene = (typeof SCENES)[number];
const LABELS: Record<Scene, string> = { ask: "Which one?", custom: "Custom", wordpress: "WordPress" };

const CSS = `
@keyframes ts-rise{from{opacity:0;transform:translateY(14px)}}
@keyframes ts-bob{50%{transform:translateY(-8px)}}
@keyframes ts-travel{from{left:0}to{left:calc(100% - 8px)}}
@keyframes ts-travel-back{from{left:calc(100% - 8px)}to{left:0}}
.ts-go{animation:ts-travel 1.4s linear infinite}
.ts-back{animation:ts-travel-back 1.4s linear infinite}
.ts-rise{animation:ts-rise .6s cubic-bezier(.2,.7,.2,1) both}
.ts-bob{animation:ts-bob 3.5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.ts-rise,.ts-bob,.ts-go,.ts-back{animation:none}}
`;

const delay = (i: number) => ({ animationDelay: `${0.15 + i * 0.18}s` });

function Cartoon() {
  return (
    <svg viewBox="0 0 220 190" className="w-40 [@container(min-width:520px)]:w-56" aria-hidden="true">
      <g stroke="#1F2C3C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M55 165c0-45 20-62 55-62s55 17 55 62z" fill="#C26445" />
        <circle cx="110" cy="70" r="34" fill="#FBDCC0" />
        <path d="M76 68c-4-42 62-52 70-8-20 2-38-4-48-16-4 12-12 20-22 24z" fill="#1F2C3C" />
        <path d="M99 88q11-6 22 0" fill="none" />
        <rect x="68" y="128" width="84" height="46" rx="5" fill="#455A65" />
        <path d="M45 176h130" />
      </g>
      <circle cx="98" cy="72" r="3.500" fill="#1F2C3C" />
      <circle cx="122" cy="72" r="3.500" fill="#1F2C3C" />
      <circle cx="110" cy="151" r="6" fill="#F2B544" />
      <g fontWeight="800" textAnchor="middle">
        <text className="ts-bob" x="38" y="70" fontSize="60" fill="#F2B544">?</text>
        <text className="ts-bob" style={{ animationDelay: "-1.7s" }} x="184" y="62" fontSize="72" fill="#C26445">?</text>
      </g>
    </svg>
  );
}

function Mockup({ wordpress }: { wordpress: boolean }) {
  if (wordpress) {
    return (
      <div className="flex overflow-hidden rounded-lg border border-slate-200">
        <div className="w-1/4 space-y-3 bg-[#1F2C3C] p-3 text-[10px] text-white sm:text-xs">
          {["Posts", "Media", "Pages", "Plugins"].map((m) => <p key={m}>{m}</p>)}
        </div>
        <div className="flex-1 space-y-2 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-[#1F2C3C] sm:text-sm">Add new page</p>
          <p className="rounded border border-slate-200 bg-white px-2 py-1.5 text-xs text-[#455A65]">Our services</p>
          <div className="h-16 rounded border border-dashed border-slate-300 bg-white sm:h-24" />
          <p className="ml-auto w-fit rounded bg-[#C26445] px-3 py-1.5 text-xs font-semibold text-white">Publish</p>
        </div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <div className="bg-[#1F2C3C] p-4">
        <p className="max-w-[12rem] text-base font-bold leading-tight text-white sm:text-xl">Your brand, built your way</p>
        <p className="mt-3 w-fit rounded bg-[#F2B544] px-3 py-1.5 text-xs font-semibold text-[#1F2C3C]">Book a visit</p>
      </div>
      <div className="grid grid-cols-3 gap-2 bg-white p-3">
        {["Services", "Bookings", "Payments"].map((c) => (
          <div key={c} className="border-t-2 border-[#C26445] pt-2 text-[10px] font-semibold text-[#1F2C3C] sm:text-xs">{c}</div>
        ))}
      </div>
    </div>
  );
}

function SceneView({ scene }: { scene: Scene }) {
  if (scene === "ask") {
    return (
      <div className="ts-rise flex h-full flex-col items-center justify-center gap-4 text-center">
        <Cartoon />
        <p className="text-2xl font-bold leading-tight text-[#1F2C3C] [@container(min-width:520px)]:text-4xl">
          Need a custom or WordPress website?
        </p>
      </div>
    );
  }
  const site = SITES[scene];
  return (
    <div className="grid h-full content-center gap-5 [@container(min-width:520px)]:grid-cols-2 [@container(min-width:520px)]:gap-6">
      <div>
        <p className="ts-rise text-xl font-bold text-[#1F2C3C] [@container(min-width:520px)]:text-2xl">{site.title}</p>
        <p className="ts-rise mt-1 text-sm text-[#455A65] sm:text-base" style={delay(0)}>{site.text}</p>
        <ul className="mt-4 divide-y divide-slate-200">
          {site.features.map((f, i) => (
            <li key={f} className="ts-rise flex items-center gap-3 py-2 text-sm font-medium text-[#1F2C3C]" style={delay(i + 1)}>
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true">
                <path d="M2 8.500l4 4 8-9" fill="none" stroke="#C26445" strokeWidth="2.200" />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="ts-rise self-center" style={delay(2)}>
        <p className="mb-2 truncate text-xs text-[#455A65]">{site.url}</p>
        <Mockup wordpress={scene === "wordpress"} />
      </div>
    </div>
  );
}

export default function TechStackSection() {
  const ref = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<Scene>("ask");
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = SCENES[(SCENES.indexOf(scene) + 1) % SCENES.length];
    const timer = setTimeout(() => setScene(next), scene === "ask" ? 4500 : 6500);
    return () => clearTimeout(timer);
  }, [scene, visible, paused]);

  useEffect(() => {
    if (!visible || hovering || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % STACK.length), 4000);
    return () => clearTimeout(timer);
  }, [active, visible, hovering]);

  const card = (i: number) => {
    const s = STACK[i];
    const on = active === i;
    const left = i < 2;
    const place = ["xl:col-start-1 xl:row-start-1", "xl:col-start-1 xl:row-start-2", "xl:col-start-3 xl:row-start-1", "xl:col-start-3 xl:row-start-2"][i];
    return (
      <div key={s.title} className={`relative ${place}`} onMouseEnter={() => { setActive(i); setHovering(true); }} onMouseLeave={() => setHovering(false)}>
        <div className={`h-full rounded-2xl border bg-white p-5 transition duration-300 ${on ? "-translate-y-1 border-[#F2B544] shadow-xl shadow-[#F2B544]/25" : "border-slate-200 shadow-sm"}`}>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ backgroundColor: s.color }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
              <path d={s.icon} />
            </svg>
          </span>
          <h3 className="mt-4 text-lg font-semibold text-[#1F2C3C]">{s.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#455A65]">{s.text}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {s.tags.map((t) => (
              <li key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#1F2C3C]">{t}</li>
            ))}
          </ul>
        </div>
        <span aria-hidden="true" className={`absolute top-1/2 hidden w-8 border-t-2 border-dashed xl:block ${left ? "left-full" : "right-full"} ${on ? "border-[#C26445]" : "border-slate-300"}`}>
          {on && <span className={`absolute -top-[5px] h-2 w-2 rounded-full bg-[#C26445] ${left ? "ts-go" : "ts-back"}`} />}
        </span>
      </div>
    );
  };

  return (
    <section ref={ref} aria-labelledby="tech-heading" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <style>{CSS}</style>
      <div className="mx-auto max-w-[1400px]">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2 id="tech-heading" className="text-3xl font-bold text-[#1F2C3C] sm:text-4xl lg:text-5xl">
            The technologies behind your website
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#455A65] sm:text-lg">
            Custom or WordPress, built with the right tools for your business.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,280px)] xl:gap-x-8 xl:gap-y-6">
          <div className="min-w-0 self-center md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        <div className="mb-6 flex justify-center gap-6 sm:gap-10">
          {SCENES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scene === s}
              onClick={() => { setScene(s); setPaused(true); }}
              className={`border-b-2 pb-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C26445] sm:text-base ${scene === s ? "border-[#C26445] text-[#1F2C3C]" : "border-transparent text-[#455A65]/70 hover:text-[#1F2C3C]"}`}
            >
              {LABELS[s]}
            </button>
          ))}
        </div>

        <div className="mx-auto w-full max-w-3xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="rounded-t-2xl bg-[#1F2C3C] p-2 sm:p-3">
            <div className="grid min-h-[560px] rounded-md bg-white p-4 [container-type:inline-size] sm:p-6">
              <SceneView key={scene} scene={scene} />
            </div>
          </div>
          <div className="relative -mx-2 h-4 rounded-b-xl bg-slate-300 sm:-mx-4">
            <span className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-md bg-slate-400" />
          </div>
        </div>

          </div>
          {STACK.map((_, i) => card(i))}
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {EXTRAS.map((e) => (
            <li key={e} className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-[#1F2C3C]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C26445]" />
              {e}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}