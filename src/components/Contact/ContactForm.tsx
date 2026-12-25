"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

type ContactSectionProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Lines the robot says, one after another */
  robotLines?: string[];
  /** TODO: replace with your real number. Leave empty to hide the call button. */
  phone?: string;
  /** Leave empty to hide the email button */
  email?: string;
  /** Options shown as tappable chips in the form */
  services?: string[];
  /** The form sends a POST with JSON to this URL */
  endpoint?: string;
  className?: string;
};

const defaultLines = [
  "Hi there! Need help with a project?",
  "Call us, or fill in the form.",
  "Tell us what you need, and we'll take it from there.",
];

/* ---------------- Robot on a call ---------------- */

const LIMB = "#8FA3AE";

function CallingRobot() {
  return (
    <svg viewBox="-10 0 140 140" className="h-full w-full" fill="none" aria-hidden>
      {/* antenna */}
      <line x1="60" y1="11" x2="60" y2="25" stroke={LIMB} strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="8" r="4.5" fill="#F2B544" className="motion-safe:animate-pulse" />

      {/* ear pods */}
      <rect x="21" y="40" width="8" height="16" rx="4" fill="#C26445" />
      <rect x="91" y="40" width="8" height="16" rx="4" fill="#C26445" />

      {/* head */}
      <rect x="28" y="24" width="64" height="48" rx="15" fill="#E7ECF0" />
      <rect x="34" y="31" width="52" height="33" rx="11" fill="#1F2C3C" />

      {/* eyes */}
      <g className="motion-safe:animate-[cs-blink_4s_infinite]" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="49" cy="46" r="5.5" fill="#F2B544" />
        <circle cx="71" cy="46" r="5.5" fill="#F2B544" />
      </g>
      {/* smile */}
      <path d="M52 56 Q60 62 68 56" stroke="#F2B544" strokeWidth="2.6" strokeLinecap="round" />

      {/* body */}
      <rect x="36" y="76" width="48" height="38" rx="12" fill="#C26445" />
      <rect x="47" y="87" width="26" height="14" rx="5" fill="#1F2C3C" opacity="0.2" />
      <circle cx="60" cy="94" r="5" fill="#F2B544" />

      {/* legs */}
      <rect x="43" y="114" width="11" height="14" rx="4" fill={LIMB} />
      <rect x="66" y="114" width="11" height="14" rx="4" fill={LIMB} />
      <rect x="39" y="125" width="19" height="8" rx="4" fill="#1F2C3C" />
      <rect x="62" y="125" width="19" height="8" rx="4" fill="#1F2C3C" />

      {/* resting arm */}
      <path d="M36 86 L24 100" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />

      {/* arm + phone at the ear (shakes like it's ringing) */}
      <path d="M84 86 L99 70" stroke={LIMB} strokeWidth="8" strokeLinecap="round" />
      <g
        className="motion-safe:animate-[cs-ring_1.6s_ease-in-out_infinite]"
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        <rect x="97" y="43" width="13" height="27" rx="3.5" fill="#1F2C3C" />
        <rect x="99.5" y="46" width="8" height="17" rx="2" fill="#F2B544" />
        <circle cx="103.5" cy="66.5" r="1.2" fill="#8FA3AE" />
      </g>
      <circle cx="100" cy="70" r="4.5" fill={LIMB} />

      {/* signal arcs */}
      <g stroke="#C26445" strokeWidth="2.2" strokeLinecap="round">
        <path d="M114.5 50 Q118.5 56.5 114.5 63" className="motion-safe:animate-[cs-wave_1.2s_ease-in-out_infinite]" />
        <path d="M119 45.5 Q125.5 56.5 119 67.5" className="motion-safe:animate-[cs-wave_1.2s_ease-in-out_0.25s_infinite]" />
      </g>
    </svg>
  );
}

function Icon({ d, className = "h-4 w-4" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

/* ---------------- Section ---------------- */

export default function ContactSection({
  eyebrow = "Get in touch",
  title = "Call us or send a message",
  subtitle = "Tell us what you need. We reply within one business day.",
  robotLines = defaultLines,
  phone = "+92 304 527 0495",
  email = "",
  services = ["Website", "Branding", "Marketing", "Something else"],
  endpoint = "/api/contact",
  className = "",
}: ContactSectionProps) {
  const uid = useId();
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  /* robot speech cycle */
  const [line, setLine] = useState(0);
  useEffect(() => {
    if (reduced || robotLines.length < 2) return;
    const id = setInterval(() => setLine((l) => (l + 1) % robotLines.length), 3400);
    return () => clearInterval(id);
  }, [reduced, robotLines.length]);
  const shownLine = reduced ? Math.min(1, robotLines.length - 1) : line;

  /* form */
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function toggle(s: string) {
    setPicked((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // honeypot: bots fill this hidden field, people don't
    if (data.get("company")) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          services: picked,
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
      setPicked([]);
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-1.5 w-full rounded-lg border border-[#455A65]/25 bg-white px-3.5 py-2.5 text-sm text-[#1F2C3C] placeholder:text-[#455A65]/50 transition focus:border-[#C26445] focus:outline-none focus:ring-2 focus:ring-[#C26445]/20";
  const label = "block text-xs font-semibold text-[#1F2C3C]";

  return (
    <section style={{ fontFamily: SANS }} className={`bg-white px-6 py-16 sm:py-20 ${className}`}>
      <style>{`
        @keyframes cs-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @keyframes cs-blink { 0%,94%,100% { transform: scaleY(1) } 97% { transform: scaleY(.1) } }
        @keyframes cs-ring { 0%,100% { transform: rotate(0) } 10%,30% { transform: rotate(-9deg) } 20%,40% { transform: rotate(9deg) } 50% { transform: rotate(0) } }
        @keyframes cs-wave { 0%,100% { opacity: .2 } 50% { opacity: 1 } }
        @keyframes cs-pop { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p style={{ fontFamily: HEADING_FONT }} className="text-xs font-bold uppercase tracking-widest text-[#C26445]">{eyebrow}</p>
          <h2 style={{ fontFamily: HEADING_FONT }} className="mt-2 text-[#1F2C3C]">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#455A65]">{subtitle}</p>
        </div>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left: calling robot */}
          <div className="relative flex flex-col items-center">
            {/* soft brand shapes */}
            <div className="pointer-events-none absolute inset-x-6 bottom-6 top-20 -z-0" aria-hidden>
              <span className="absolute left-0 top-10 h-10 w-36 rounded-full bg-[#F2B544]/30" />
              <span className="absolute bottom-6 right-0 h-12 w-44 rounded-full bg-[#455A65]/15" />
              <span className="absolute bottom-0 left-10 h-8 w-28 rounded-full bg-[#C26445]/20" />
            </div>

            {/* speech bubble */}
            <div className="relative z-10 min-h-[72px] w-full max-w-xs rounded-2xl bg-[#1F2C3C] px-5 py-4 text-center text-sm font-medium leading-snug text-white shadow-xl shadow-[#1F2C3C]/20 sm:text-base">
              <p key={shownLine} className="motion-safe:animate-[cs-pop_0.4s_ease-out]">
                {robotLines[shownLine]}
              </p>
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1F2C3C]" aria-hidden />
            </div>

            {/* robot */}
            <div className="relative z-10 mt-4 h-48 w-48 motion-safe:animate-[cs-bob_3.2s_ease-in-out_infinite] sm:h-56 sm:w-56">
              <CallingRobot />
            </div>

            {/* quick contact */}
            {(phone || email) && (
              <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-3">
                {phone && (
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    style={{ fontFamily: HEADING_FONT }}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#1F2C3C] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#1F2C3C]/25 transition hover:-translate-y-0.5 hover:bg-[#2B424F] hover:shadow-lg hover:shadow-[#1F2C3C]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                  >
                    <Icon
                      className="h-4 w-4 transition-transform group-hover:-rotate-12"
                      d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
                    />
                    Call {phone}
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    style={{ fontFamily: HEADING_FONT }}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#1F2C3C] px-5 py-2 text-sm font-semibold text-[#1F2C3C] transition hover:-translate-y-0.5 hover:bg-[#1F2C3C] hover:text-white hover:shadow-md hover:shadow-[#1F2C3C]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                  >
                    <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
                    Email us
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right: form */}
          <div className="rounded-2xl bg-white p-6 shadow-[0_24px_64px_-16px_rgba(31,44,60,0.22),0_4px_16px_-4px_rgba(31,44,60,0.08)] ring-1 ring-[#455A65]/20 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_76px_-14px_rgba(31,44,60,0.28),0_8px_24px_-6px_rgba(194,100,69,0.14)] sm:p-8">
            {status === "success" ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center motion-safe:animate-[cs-pop_0.4s_ease-out]" role="status">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#C26445]">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h3 style={{ fontFamily: HEADING_FONT }} className="mt-5 text-[#1F2C3C]">Message sent</h3>
                <p className="mt-2 max-w-xs text-sm text-[#455A65]">
                  Thank you! We&apos;ll get back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  style={{ fontFamily: HEADING_FONT }}
                  className="mt-6 text-sm font-semibold text-[#C26445] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#F2B544]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-name`} style={{ fontFamily: HEADING_FONT }} className={label}>
                      Full name
                    </label>
                    <input id={`${uid}-name`} name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-email`} style={{ fontFamily: HEADING_FONT }} className={label}>
                      Email
                    </label>
                    <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-phone`} style={{ fontFamily: HEADING_FONT }} className={label}>
                    Phone <span className="font-normal text-[#455A65]/70">(optional)</span>
                  </label>
                  <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="So we can call you back" className={field} />
                </div>

                <fieldset>
                  <legend style={{ fontFamily: HEADING_FONT }} className={label}>What do you need?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {services.map((s) => {
                      const on = picked.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(s)}
                          style={{ fontFamily: HEADING_FONT }}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544] ${
                            on
                              ? "bg-[#455A65] text-white shadow-sm"
                              : "bg-[#EEF1F4] text-[#455A65] hover:bg-[#E2E9EE] hover:shadow-sm"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor={`${uid}-message`} style={{ fontFamily: HEADING_FONT }} className={label}>
                    Tell us about your project
                  </label>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    required
                    rows={4}
                    placeholder="What are you looking to build or improve?"
                    className={`${field} resize-y`}
                  />
                </div>

                {/* honeypot */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                  <label>
                    Company
                    <input name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  style={{ fontFamily: HEADING_FONT }}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C26445] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#C26445]/30 transition hover:-translate-y-0.5 hover:bg-[#AD563A] hover:shadow-lg hover:shadow-[#C26445]/40 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin" aria-hidden />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <Icon className="h-4 w-4 transition-transform group-hover:translate-x-1" d="M5 12h14M13 6l6 6-6 6" />
                    </>
                  )}
                </button>

                <div aria-live="polite" className="min-h-[1.25rem] text-center text-xs">
                  {status === "error" ? (
                    <p className="font-medium text-[#B42318]">
                      Something went wrong. Please try again{phone ? ` or call us on ${phone}` : ""}.
                    </p>
                  ) : (
                    <p className="text-[#455A65]">We reply within one business day.</p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}