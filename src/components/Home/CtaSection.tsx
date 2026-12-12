"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

type Line = {
  /** "client" = robot on the top-left, "axel" = robot on the bottom-right */
  who: "client" | "axel";
  text: string;
};

type CtaSectionProps = {
  title?: string;
  subtitle?: string;
  contactLabel?: string;
  contactHref?: string;
  meetingLabel?: string;
  meetingHref?: string;
  conversation?: Line[];
};

const defaultConversation: Line[] = [
  { who: "client", text: "Hello!" },
  { who: "axel", text: "Hi! Welcome to AxelTech." },
  { who: "client", text: "I have a project like this: an app to track my deliveries live." },
  { who: "axel", text: "Nice idea. What should customers be able to do?" },
  { who: "client", text: "See their order on a map and get alerts when it's close." },
  { who: "axel", text: "We can build that. Want to talk it through?" },
  { who: "client", text: "Yes! How do we start?" },
  { who: "axel", text: "Contact us or book a meeting below." },
];

/* ---------------- Waves: orange on the left, slate on the right ---------------- */

// Each wave is a vertical, wavy edge running top to bottom.
// `x` shifts the edge sideways; `side` fills everything to its left or right.
function edge(x: number, side: "left" | "right", flip = 1) {
  const a = 80 * flip;
  const d = `M${x} -100 C ${x + a} -20, ${x - a} 60, ${x} 150 S ${x + a} 280, ${x} 360 S ${x - a} 440, ${x} 520`;
  return side === "left"
    ? `${d} L-300 520 L-300 -100 Z`
    : `${d} L1800 520 L1800 -100 Z`;
}

function Waves() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      {/* slate side (right): layered, getting darker toward the edge */}
      <g className="motion-safe:animate-[axel-drift_10s_ease-in-out_infinite_alternate]">
        <path d={edge(800, "right", -1)} fill="#5B7480" opacity="0.45" />
      </g>
      <g className="motion-safe:animate-[axel-drift_8s_ease-in-out_infinite_alternate-reverse]">
        <path d={edge(1030, "right", 1)} fill="#2F4452" opacity="0.6" />
      </g>
      <g className="motion-safe:animate-[axel-drift_12s_ease-in-out_infinite_alternate]">
        <path d={edge(1250, "right", -1)} fill="#243645" opacity="0.5" />
      </g>

      {/* orange side (left): a deeper band behind, the main wave in front */}
      <g className="motion-safe:animate-[axel-drift_9s_ease-in-out_infinite_alternate]">
        <path d={edge(700, "left", -1)} fill="#A9512F" />
      </g>
      <g className="motion-safe:animate-[axel-drift_7s_ease-in-out_infinite_alternate-reverse]">
        <path d={edge(620, "left", 1)} fill="#C26445" />
        {/* amber crest along the orange edge */}
        <path
          d={`M620 -100 C 700 -20, 540 60, 620 150 S 700 280, 620 360 S 540 440, 620 520`}
          stroke="#F2B544"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}

/* ---------------- Robot (on a phone call) ---------------- */

const LIMB = "#8FA3AE";

function Robot({
  variant,
  talking,
  body,
  chest,
}: {
  variant: "client" | "axel";
  talking: boolean;
  body: string;
  chest: string;
}) {
  // The AxelTech robot is mirrored so its phone faces the client robot.
  const flip = variant === "axel";
  const bar = talking
    ? "origin-bottom motion-safe:animate-[axel-talk_0.5s_ease-in-out_infinite]"
    : "origin-bottom";
  const arc = (delay: string) => ({
    className: talking ? "motion-safe:animate-[axel-ring_1s_ease-in-out_infinite]" : "",
    style: { animationDelay: delay, opacity: talking ? undefined : 0.25 } as React.CSSProperties,
  });

  return (
    <svg viewBox="-10 0 140 140" className="h-full w-full" fill="none" aria-hidden>
      <g transform={flip ? "translate(120 0) scale(-1 1)" : undefined}>
        {/* antenna */}
        <line x1="60" y1="11" x2="60" y2="25" stroke={LIMB} strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="8" r="4.5" fill="#F2B544" className={talking ? "motion-safe:animate-pulse" : ""} />

        {/* ear pods */}
        <rect x="21" y="40" width="8" height="16" rx="4" fill="#C26445" />
        <rect x="91" y="40" width="8" height="16" rx="4" fill="#C26445" />

        {/* head: light shell, dark face plate */}
        <rect x="28" y="24" width="64" height="48" rx="15" fill="#EEF1F4" />
        <rect x="34" y="31" width="52" height="33" rx="11" fill="#1F2C3C" />

        {/* eyes */}
        <g className="motion-safe:animate-[axel-blink_4s_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle cx="49" cy="46" r="5.5" fill="#F2B544" />
          <circle cx="71" cy="46" r="5.5" fill="#F2B544" />
        </g>

        {/* mouth bars: only move while this robot is speaking */}
        <g fill="#F2B544">
          <rect x="52" y="55" width="3" height="5" rx="1.5" className={bar} style={{ transformBox: "fill-box" }} />
          <rect x="58.5" y="55" width="3" height="5" rx="1.5" className={bar} style={{ transformBox: "fill-box", animationDelay: "0.15s" }} />
          <rect x="65" y="55" width="3" height="5" rx="1.5" className={bar} style={{ transformBox: "fill-box", animationDelay: "0.3s" }} />
        </g>

        {/* body */}
        <rect x="36" y="76" width="48" height="38" rx="12" fill={body} />
        <rect x="47" y="87" width="26" height="14" rx="5" fill="#1F2C3C" opacity="0.2" />
        <circle cx="60" cy="94" r="5" fill={chest} />

        {/* legs */}
        <rect x="43" y="114" width="11" height="14" rx="4" fill={LIMB} />
        <rect x="66" y="114" width="11" height="14" rx="4" fill={LIMB} />
        <rect x="39" y="125" width="19" height="8" rx="4" fill="#EEF1F4" />
        <rect x="62" y="125" width="19" height="8" rx="4" fill="#EEF1F4" />

        {/* resting arm */}
        <path d="M36 86 L24 100" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />

        {/* raised arm holding the phone to the ear */}
        <path d="M84 86 L99 70" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />
        <rect x="97" y="43" width="13" height="27" rx="3.5" fill="#EEF1F4" />
        <rect x="99.5" y="46" width="8" height="17" rx="2" fill="#1F2C3C" />
        <circle cx="103.5" cy="66.5" r="1.2" fill="#8FA3AE" />
        <circle cx="100" cy="70" r="4.5" fill={LIMB} />

        {/* signal arcs: light up while this robot is speaking */}
        <g stroke="#F2B544" strokeWidth="2.2" strokeLinecap="round">
          <path d="M114.5 50 Q118.5 56.5 114.5 63" {...arc("0s")} />
          <path d="M119 45.5 Q125.5 56.5 119 67.5" {...arc("0.2s")} />
        </g>
      </g>
    </svg>
  );
}

/* ---------------- Speech bubble ---------------- */

function Bubble({
  text,
  dots,
  side,
  speaking,
}: {
  text: string;
  dots: boolean;
  side: "left" | "right";
  speaking: boolean;
}) {
  const hidden = !dots && text === "";
  return (
    <div
      className={`relative flex min-h-[56px] w-44 items-center rounded-2xl bg-white px-3.5 py-2.5 text-left text-xs font-medium leading-snug text-[#1F2F40] shadow-lg shadow-black/20 transition-opacity duration-300 sm:w-56 sm:px-4 sm:text-sm md:w-48 lg:w-60 ${
        hidden ? "invisible opacity-0" : speaking ? "opacity-100" : "opacity-60"
      }`}
    >
      {dots ? (
        <span className="flex items-center gap-1.5" aria-label="typing">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full bg-[#455A65] motion-safe:animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
      ) : (
        <span>
          {text}
          {speaking && (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-[#C26445] motion-safe:animate-[axel-caret_0.8s_steps(1)_infinite]" />
          )}
        </span>
      )}
      <span
        className={`absolute top-5 h-3 w-3 rotate-45 bg-white ${
          side === "left" ? "-left-1.5" : "-right-1.5"
        }`}
      />
    </div>
  );
}

/* ---------------- Section ---------------- */

export default function CtaSection({
  title = "Have a project in mind?",
  contactLabel = "Contact us",
  contactHref = "/contact-us",
  meetingLabel = "Book a meeting",
  meetingHref = "/book-a-meeting",
  conversation = defaultConversation,
}: CtaSectionProps) {
  const last = conversation.length - 1;

  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"thinking" | "typing" | "hold">("thinking");
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const msg = conversation[idx];
    let t: ReturnType<typeof setTimeout>;

    if (phase === "thinking") {
      t = setTimeout(() => {
        setTyped(0);
        setPhase("typing");
      }, idx === 0 ? 600 : 800);
    } else if (phase === "typing") {
      if (typed < msg.text.length) {
        t = setTimeout(() => setTyped(typed + 1), 30);
      } else {
        t = setTimeout(() => setPhase("hold"), 0);
      }
    } else {
      t = setTimeout(
        () => {
          setIdx(idx === last ? 0 : idx + 1);
          setTyped(0);
          setPhase("thinking");
        },
        idx === last ? 5000 : 1100
      );
    }
    return () => clearTimeout(t);
  }, [idx, phase, typed, reduced, conversation, last]);

  const effIdx = reduced ? last : idx;
  const effPhase = reduced ? "hold" : phase;
  const cur = conversation[effIdx];
  const effTyped = reduced ? cur.text.length : typed;

  function viewFor(who: Line["who"]) {
    if (cur.who === who) {
      if (effPhase === "thinking") return { text: "", dots: true, speaking: true, talking: false };
      return {
        text: cur.text.slice(0, effTyped),
        dots: false,
        speaking: true,
        talking: effPhase === "typing" && effTyped < cur.text.length,
      };
    }
    for (let j = effIdx - 1; j >= 0; j--) {
      if (conversation[j].who === who) {
        return { text: conversation[j].text, dots: false, speaking: false, talking: false };
      }
    }
    return { text: "", dots: false, speaking: false, talking: false };
  }

  const client = viewFor("client");
  const axel = viewFor("axel");
  const nudge = effIdx === last;

  const btnBase =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]";
  const nudgeRing = nudge
    ? "ring-2 ring-white/80 ring-offset-0"
    : "ring-0 ring-transparent ring-offset-0";

  return (
    <section className="relative overflow-hidden bg-[#455A65] px-4 pb-20 pt-8 md:h-[420px] md:px-6 md:py-0">
      <style>{`
        @keyframes axel-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @keyframes axel-talk { 0%,100% { transform: scaleY(.5) } 50% { transform: scaleY(1.6) } }
        @keyframes axel-blink { 0%,94%,100% { transform: scaleY(1) } 97% { transform: scaleY(.1) } }
        @keyframes axel-ring { 0%,100% { opacity: .2 } 50% { opacity: 1 } }
        @keyframes axel-caret { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
        @keyframes axel-drift { from { transform: translateY(-30px) } to { transform: translateY(30px) } }
      `}</style>

      <Waves />

      {/* The whole scene sits in one compact block so the robots stay close to each other */}
      <div className="relative mx-auto flex max-w-3xl flex-col gap-5 md:block md:h-full">
        {/* Client robot: top-left of the scene */}
        <div className="flex items-start gap-2 sm:gap-3 md:absolute md:left-0 md:top-6">
          <div className="h-24 w-24 shrink-0 motion-safe:animate-[axel-bob_3s_ease-in-out_infinite] sm:h-28 sm:w-28 md:h-32 md:w-32">
            <Robot variant="client" talking={client.talking} body="#1F2C3C" chest="#F2B544" />
          </div>
          <div className="pt-1">
            <Bubble text={client.text} dots={client.dots} side="left" speaking={client.speaking} />
          </div>
        </div>

        {/* Center: heading + buttons */}
        <div className="mx-auto flex max-w-md flex-col items-center text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)] md:absolute md:left-1/2 md:top-1/2 md:max-w-lg md:-translate-x-1/2 md:-translate-y-1/2">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href={contactHref}
              className={`${btnBase} bg-[#F2B544] text-[#1F2F40] shadow-md shadow-black/25 hover:bg-[#F7C566] ${nudgeRing}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:-rotate-6 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.7A8 8 0 1 1 21 12Z" />
              </svg>
              {contactLabel}
            </Link>
            <Link
              href={meetingHref}
              className={`${btnBase} border border-white/60 text-white hover:border-white hover:bg-white hover:text-[#1F2F40] ${nudgeRing}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:-rotate-6 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              {meetingLabel}
            </Link>
          </div>
        </div>

        {/* AxelTech robot: bottom-right of the scene */}
        <div className="flex flex-row-reverse items-end gap-2 self-end sm:gap-3 md:absolute md:bottom-6 md:right-0">
          <div className="h-24 w-24 shrink-0 motion-safe:animate-[axel-bob_3s_ease-in-out_1.2s_infinite] sm:h-28 sm:w-28 md:h-32 md:w-32">
            <Robot variant="axel" talking={axel.talking} body="#C26445" chest="#F2B544" />
          </div>
          <div className="pb-1">
            <Bubble text={axel.text} dots={axel.dots} side="right" speaking={axel.speaking} />
          </div>
        </div>
      </div>
    </section>
  );
}