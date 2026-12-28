"use client";

import React, { useEffect, useRef, useState } from "react";

type Kind = "corporate" | "commerce" | "saas" | "learning" | "portal";

const TYPES: { kind: Kind; title: string; description: string }[] = [
  { kind: "corporate", title: "Corporate & Agency", description: "Services, case studies and booking flows." },
  { kind: "commerce", title: "E-Commerce", description: "Catalogs, variants and easy checkout." },
  { kind: "saas", title: "SaaS & Web Apps", description: "Sign-up flows and live workspaces." },
  { kind: "learning", title: "E-Learning & LMS", description: "Video lessons and progress tracking." },
  { kind: "portal", title: "Custom Portals", description: "Role-based access and internal tools." },
];

// --c is the graphic color, --t the value color (amber is too light for small text).
const THEME: Record<Kind, [string, string]> = {
  corporate: ["#1F2C3C", "#1F2C3C"],
  commerce: ["#C26445", "#C26445"],
  saas: ["#F2B544", "#1F2C3C"],
  learning: ["#455A65", "#455A65"],
  portal: ["#C26445", "#C26445"],
};

// Ticks while the card is on screen. Stays still for reduced-motion visitors.
function useTick(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    const timer = window.setInterval(() => visible && setTick((t) => t + 1), ms);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [ms]);
  return [ref, tick] as const;
}

const row = "flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-[#1F2C3C]/[0.08]";

function Feed({ items, tick }: { items: [string, string][]; tick: number }) {
  return (
    <div className="space-y-1.5">
      {[0, 1, 2].map((i) => {
        const [label, meta] = items[(tick - i) % items.length];
        return (
          <div key={tick - i} className={`${row} ${i === 0 ? "wt-in" : ""}`}>
            <span className="truncate font-medium text-[#1F2C3C]">{label}</span>
            <span className="shrink-0 font-semibold text-[var(--t)]">{meta}</span>
          </div>
        );
      })}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-[#455A65]">{label}</span>
      <span className="text-base font-semibold tabular-nums text-[var(--t)]">{value}</span>
    </div>
  );
}

function Screen({ kind }: { kind: Kind }) {
  const [ref, tick] = useTick(kind === "saas" ? 900 : 1700);
  let body: React.ReactNode;

  if (kind === "corporate") {
    body = <Feed tick={tick} items={[["Consultation booked", "10:30"], ["Case study viewed", "now"], ["Quote requested", "new"], ["Meeting confirmed", "14:00"]]} />;
  } else if (kind === "commerce") {
    const count = (tick % 4) + 1;
    body = (
      <>
        <Stat label="Cart total" value={`$${count * 24}`} />
        <div className={row}>
          <span className="font-medium text-[#1F2C3C]">Linen tote</span>
          <span key={tick} className="wt-press rounded-md bg-[var(--c)] px-2 py-0.5 text-white">Add</span>
        </div>
        <div key={count} className={`${row} wt-in`}>
          <span className="text-[#455A65]">{count === 4 ? "Order placed" : "Items in cart"}</span>
          <span className="font-semibold text-[var(--t)]">{count === 4 ? "✓" : count}</span>
        </div>
      </>
    );
  } else if (kind === "saas") {
    const at = (i: number) => 30 + Math.round(16 * Math.sin((tick + i) / 1.7) + 8 * Math.sin((tick + i) / 0.9));
    const points = Array.from({ length: 12 }, (_, i) => `${i * 16},${64 - at(i)}`).join(" ");
    body = (
      <>
        <Stat label="Active users" value={String(120 + at(11))} />
        <svg viewBox="0 0 176 68" className="h-[68px] w-full" aria-hidden="true">
          <polygon points={`0,68 ${points} 176,68`} fill="var(--c)" fillOpacity=".18" />
          <polyline points={points} fill="none" stroke="var(--c)" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </>
    );
  } else if (kind === "learning") {
    const done = tick % 4;
    body = (
      <>
        <Stat label="Course progress" value={`${Math.round((done / 3) * 100)}%`} />
        <div className="h-1.5 overflow-hidden rounded-full bg-[#455A65]/15">
          <div className="h-full rounded-full bg-[var(--c)] transition-all duration-700" style={{ width: `${(done / 3) * 100}%` }} />
        </div>
        {["Introduction", "Core skills", "Final project"].map((lesson, i) => (
          <div key={lesson} className={row}>
            <span className="font-medium text-[#1F2C3C]">{lesson}</span>
            <span className="font-semibold text-[var(--t)]">{i < done ? "✓" : i === done ? "Playing" : "Next"}</span>
          </div>
        ))}
      </>
    );
  } else {
    body = <Feed tick={tick} items={[["Request approved", "Admin"], ["Report exported", "Manager"], ["File uploaded", "Staff"], ["Access updated", "Admin"]]} />;
  }

  return (
    <div ref={ref} aria-hidden="true" style={{ "--c": THEME[kind][0], "--t": THEME[kind][1] } as React.CSSProperties} className="h-40 overflow-hidden rounded-xl border-t-2 border-[var(--c)] bg-[#455A65]/[0.06] p-2.5 text-[10px]">
      <div className="mb-2 flex items-center justify-between text-[#455A65]">
        <span className="flex items-center gap-1.5"><i className="wt-dot h-1.5 w-1.5 rounded-full bg-[var(--c)]" />Live preview</span>
        <span>Sample data</span>
      </div>
      <div className="space-y-1.5">{body}</div>
    </div>
  );
}

const MOTION = `
.wt-in{animation:wt-in .5s ease-out}
.wt-press{animation:wt-press .45s ease-out}
.wt-dot{animation:wt-dot 1.6s ease-in-out infinite}
@keyframes wt-in{from{opacity:0;transform:translateY(-8px)}}
@keyframes wt-press{40%{transform:scale(.86)}}
@keyframes wt-dot{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.wt-in,.wt-press,.wt-dot{animation:none}}
`;

export default function WebsiteTypesSection() {
  return (
    <section aria-labelledby="website-types-heading" className="w-full bg-white pt-2 pb-6 font-[family-name:var(--font-manrope)] md:pt-3 md:pb-8">
      <style>{MOTION}</style>
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#455A65]">Capabilities</p>
          <h2 id="website-types-heading" className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-semibold tracking-tight text-[#1F2C3C] md:text-3xl">
            Types of Websites
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#455A65] md:text-base">
            Core web architectures engineered by AxelTech for speed, clarity, and long-term scale.
          </p>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-5">
          {TYPES.map((type) => (
            <li
              key={type.kind}
              className="w-full rounded-2xl bg-white p-4 ring-1 ring-[#1F2C3C]/[0.07] shadow-[0_1px_2px_rgba(31,44,60,0.06),0_18px_36px_-18px_rgba(31,44,60,0.28)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(31,44,60,0.06),0_30px_48px_-20px_rgba(31,44,60,0.34)] sm:w-[calc(50%-0.625rem)] lg:w-[calc(20%-1rem)]"
            >
              <Screen kind={type.kind} />
              <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-sm font-semibold text-[#1F2C3C]">{type.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#455A65]">{type.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}