"use client";

import { useRef, useState } from "react";

type TrustNode = {
  id: "issue" | "own" | "verify" | "audit";
  label: string;
  caption: string;
  accent: string;
  badgeText: string;
};

type WhyClientTrustProps = {
  heading?: string;
  subheading?: string;
  nodes?: TrustNode[];
  className?: string;
};

const defaultNodes: TrustNode[] = [
  {
    id: "issue",
    label: "Scope & Architecture",
    caption: "Locked milestones, Next.js + CMS plan, and clear pricing upfront.",
    accent: "var(--burnt-orange)",
    badgeText: "01",
  },
  {
    id: "own",
    label: "Direct Ownership",
    caption: "Work straight with the engineers building your site—no handoff gaps.",
    accent: "var(--amber)",
    badgeText: "02",
  },
  {
    id: "verify",
    label: "Live Proof & Speed",
    caption: "Staging previews, Core Web Vitals, and SEO checks on every build.",
    accent: "var(--slate)",
    badgeText: "03",
  },
  {
    id: "audit",
    label: "Ongoing Care",
    caption: "Fast post-launch fixes, monitoring, and iteration as you grow.",
    accent: "var(--navy-dark, #141d28)",
    badgeText: "04",
  },
];

function NodeArtwork({ id }: { id: TrustNode["id"] }) {
  if (id === "issue") {
    return (
      <svg viewBox="0 0 120 84" className="h-16 w-24" aria-hidden="true">
        <path d="M18 38L44 22l26 16v4H18v-4Zm6 8h8v22h-8V46Zm16 0h8v22h-8V46Zm16 0h8v22h-8V46ZM12 68h64v8H12v-8Z" fill="var(--navy)" />
        <rect x="74" y="16" width="32" height="44" rx="4" fill="#FFFFFF" stroke="var(--navy)" strokeWidth="2.5" />
        <path d="M81 26h18M81 34h18M81 42h12" stroke="var(--slate)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="103" cy="19" r="9" fill="var(--burnt-orange)" />
        <path d="M99.5 19.2l2.3 2.3 4.4-4.8" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "own") {
    return (
      <svg viewBox="0 0 120 84" className="h-16 w-24" aria-hidden="true">
        <rect x="34" y="6" width="52" height="72" rx="10" fill="var(--navy)" />
        <rect x="40" y="14" width="40" height="52" rx="4" fill="#FFFFFF" />
        <rect x="47" y="22" width="26" height="34" rx="3" fill="var(--surface-secondary)" stroke="var(--slate)" strokeWidth="1.5" />
        <path d="M52 31h16M52 38h16M52 45h10" stroke="var(--navy)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="78" cy="22" r="9" fill="var(--amber)" />
        <path d="M74.5 22.2l2.3 2.3 4.4-4.8" fill="none" stroke="var(--navy)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "verify") {
    return (
      <svg viewBox="0 0 120 84" className="h-16 w-24" aria-hidden="true">
        <rect x="18" y="14" width="84" height="48" rx="6" fill="var(--navy)" />
        <rect x="24" y="20" width="72" height="36" rx="3" fill="#FFFFFF" />
        <rect x="30" y="27" width="26" height="22" rx="2" fill="var(--surface-secondary)" stroke="var(--slate)" strokeWidth="1.5" />
        <path d="M63 30h20M63 37h26M63 44h16" stroke="var(--slate)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M10 66h100l6 8H4l6-8Z" fill="var(--slate)" />
        <circle cx="96" cy="22" r="9" fill="var(--burnt-orange)" />
        <path d="M92.5 22.2l2.3 2.3 4.4-4.8" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 84" className="h-16 w-24" aria-hidden="true">
      <circle cx="44" cy="38" r="18" fill="#FFFFFF" stroke="var(--slate)" strokeWidth="3" />
      <path d="M57 51l12 12" stroke="var(--navy)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="78" cy="34" r="16" fill="#FFFFFF" stroke="var(--slate)" strokeWidth="3" />
      <path d="M89 45l11 11" stroke="var(--navy)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="60" cy="42" r="10" fill="var(--amber)" />
      <path d="M56.5 42.2l2.3 2.3 4.4-4.8" fill="none" stroke="var(--navy)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ArrowDirection = "up-right" | "down-right" | "down-left" | "up-left";

function LoopArrow({
  direction,
  color,
  className = "",
}: {
  direction: ArrowDirection;
  color: string;
  className?: string;
}) {
  const paths: Record<ArrowDirection, { line: string; head: string }> = {
    // 01 (left) -> 02 (top)
    "up-right": {
      line: "M 14 58 Q 48 16 96 14",
      head: "M 86 7 L 99 14 L 88 23",
    },
    // 02 (top) -> 03 (right)
    "down-right": {
      line: "M 14 14 Q 62 16 96 58",
      head: "M 85 53 L 98 61 L 101 46",
    },
    // 03 (right) -> 04 (bottom)
    "down-left": {
      line: "M 96 14 Q 62 56 14 58",
      head: "M 24 49 L 11 58 L 24 65",
    },
    // 04 (bottom) -> 01 (left)
    "up-left": {
      line: "M 96 58 Q 48 56 14 14",
      head: "M 11 26 L 12 11 L 25 18",
    },
  };

  const { line, head } = paths[direction];

  return (
    <svg
      viewBox="0 0 110 72"
      className={`pointer-events-none hidden h-14 w-24 lg:block ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={line}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      <path
        d={head}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WhyClientTrustSection({
  heading = "Why Clients Trust AxelTech",
  subheading = "A closed loop built on clear architecture, direct ownership, and verifiable delivery.",
  nodes = defaultNodes,
  className = "",
}: WhyClientTrustProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<TrustNode["id"] | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovering: false });

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<
    TrustNode["id"],
    TrustNode
  >;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (0.5 - py) * 3.5, y: (px - 0.5) * 4.5, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, hovering: false });
    setActiveId(null);
  };

  const renderCircle = (node: TrustNode) => {
    const isActive = activeId === node.id;
    return (
      <button
        type="button"
        onMouseEnter={() => setActiveId(node.id)}
        onMouseLeave={() => setActiveId(null)}
        onFocus={() => setActiveId(node.id)}
        onBlur={() => setActiveId(null)}
        className={`trust-circle relative flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 bg-surface-secondary p-3.5 text-center shadow-[0_14px_32px_rgba(0,0,0,0.28)] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber sm:h-44 sm:w-44 ${
          isActive
            ? "scale-105 border-amber shadow-[0_20px_44px_rgba(242,181,68,0.22)]"
            : "border-white/25 hover:border-amber/70"
        }`}
        style={{ transform: isActive ? "translateZ(28px)" : "translateZ(16px)" }}
      >
        <span
          className="mb-0.5 rounded-full px-2 py-0.5 font-heading text-[10px] font-bold tracking-widest text-white"
          style={{ backgroundColor: node.accent }}
        >
          {node.badgeText}
        </span>
        <NodeArtwork id={node.id} />
        <span className="mt-0.5 font-heading text-xs font-bold leading-tight text-navy">
          {node.label}
        </span>
      </button>
    );
  };

  return (
    <section
      id="client-trust"
      aria-labelledby="client-trust-heading"
      className={`w-full overflow-hidden bg-navy py-12 font-sans text-white sm:py-16 ${className}`}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .trust-loop-3d,
          .trust-circle {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "1200px" }}
        className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-10"
      >
        <div
          className="trust-loop-3d"
          style={{
            transformStyle: "preserve-3d",
            transform: tilt.hovering
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
              : "rotateX(0deg) rotateY(0deg)",
            transition: tilt.hovering
              ? "transform 140ms ease-out"
              : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="mx-auto max-w-xl text-center">
            <h2
              id="client-trust-heading"
              className="font-heading text-2xl font-bold tracking-[-0.02em] text-amber sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
              {subheading}
            </p>
          </div>

          <div className="mt-8 grid items-center gap-6 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-[auto_auto_auto] lg:gap-x-4 lg:gap-y-2">
            {/* 01 -> 02 */}
            <LoopArrow
              direction="up-right"
              color="var(--burnt-orange)"
              className="justify-self-end lg:col-start-1 lg:row-start-1 lg:self-end"
            />

            {/* 02: Top */}
            <div className="flex flex-col items-center gap-2 lg:col-start-2 lg:row-start-1">
              {renderCircle(byId.own)}
              <p className="max-w-[230px] text-center text-xs leading-snug text-white/85">
                {byId.own.caption}
              </p>
            </div>

            {/* 02 -> 03 */}
            <LoopArrow
              direction="down-right"
              color="var(--amber)"
              className="justify-self-start lg:col-start-3 lg:row-start-1 lg:self-end"
            />

            {/* 01: Left */}
            <div className="flex flex-col items-center gap-2 lg:col-start-1 lg:row-start-2 lg:items-end lg:text-right">
              <p className="max-w-[220px] text-xs leading-snug text-white/85">
                {byId.issue.caption}
              </p>
              {renderCircle(byId.issue)}
            </div>

            {/* Center hub */}
            <div className="hidden flex-col items-center justify-center lg:col-start-2 lg:row-start-2 lg:flex">
              <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-center backdrop-blur-sm">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-amber">
                  Trust Cycle
                </p>
                <p className="mt-0.5 font-heading text-xs font-semibold text-white">
                  01 → 02 → 03 → 04
                </p>
              </div>
            </div>

            {/* 03: Right */}
            <div className="flex flex-col items-center gap-2 lg:col-start-3 lg:row-start-2 lg:items-start lg:text-left">
              <p className="max-w-[220px] text-xs leading-snug text-white/85">
                {byId.verify.caption}
              </p>
              {renderCircle(byId.verify)}
            </div>

            {/* 04 -> 01 */}
            <LoopArrow
              direction="up-left"
              color="var(--burnt-orange)"
              className="justify-self-end lg:col-start-1 lg:row-start-3 lg:self-start"
            />

            {/* 04: Bottom */}
            <div className="flex flex-col items-center gap-2 lg:col-start-2 lg:row-start-3">
              {renderCircle(byId.audit)}
              <p className="max-w-[235px] text-center text-xs leading-snug text-white/85">
                {byId.audit.caption}
              </p>
            </div>

            {/* 03 -> 04 */}
            <LoopArrow
              direction="down-left"
              color="var(--amber)"
              className="justify-self-start lg:col-start-3 lg:row-start-3 lg:self-start"
            />
          </div>
        </div>
      </div>
    </section>
  );
}