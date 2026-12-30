import type { ReactNode } from "react";

const HEADING = "var(--font-manrope), Manrope, sans-serif";

function Line({ w, tone = "bg-[#DCE3EA]" }: { w: string; tone?: string }) {
  return <span className={`block h-2 rounded-full ${tone} ${w}`} />;
}

function Window({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-[#DCE3EA] bg-white p-3">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-[#C26445]" />
        <span className="size-2 rounded-full bg-[#F2B544]" />
        <span className="size-2 rounded-full bg-[#455A65]" />
        {label && <span className="ml-auto text-[11px] font-semibold text-[#455A65]">{label}</span>}
      </div>
      {children}
    </div>
  );
}

function Status({ text, mark, tone }: { text: string; mark: string; tone: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#DCE3EA] bg-white p-3">
      <span className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs ${tone}`}>{mark}</span>
      <span className="flex-1 space-y-2">
        <span className="block text-xs font-semibold">{text}</span>
        <Line w="w-3/4" />
      </span>
    </div>
  );
}

const STEPS: { title: string; text: string; wide?: boolean; visual: ReactNode }[] = [
  {
    title: "Discover",
    text: "We learn your goals, users and budget.",
    visual: (
      <Window>
        <p className="flex items-center gap-2 rounded-lg border border-[#DCE3EA] px-3 py-2 text-[11px] font-semibold text-[#455A65]">
          <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" stroke="#C26445" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="M16 16l4 4" />
          </svg>
          What do users need?
        </p>
        <div className="mt-3 space-y-2">
          <Line w="w-4/5" />
          <Line w="w-1/2" tone="bg-[#F2B544]/60" />
        </div>
      </Window>
    ),
  },
  {
    title: "Plan",
    text: "Features, timeline and technology are agreed.",
    visual: (
      <div className="space-y-2">
        <Status text="Features agreed" mark="✓" tone="bg-[#1F2C3C] text-white" />
        <Status text="Timeline set" mark="✓" tone="bg-[#C26445] text-white" />
      </div>
    ),
  },
  {
    title: "Design",
    text: "You review clickable screens and request changes before we build.",
    wide: true,
    visual: (
      <Window label="Screen preview">
        <div className="grid grid-cols-3 gap-3">
          {["Sign in", "Home", "Checkout"].map((name, i) => (
            <div key={name} className="space-y-2 rounded-xl border-2 border-[#1F2C3C] p-2">
              <span className={`block h-8 rounded-lg ${["bg-[#F4F6F8]", "bg-[#C26445]", "bg-[#F2B544]"][i]}`} />
              <Line w="w-full" />
              <Line w="w-2/3" />
              <p className="text-center text-[11px] font-semibold">{name}</p>
            </div>
          ))}
        </div>
      </Window>
    ),
  },
  {
    title: "Build",
    text: "Working versions arrive in short cycles, so you see progress early.",
    wide: true,
    visual: (
      <Window label="Sprint → Review → Release">
        <div className="grid grid-cols-3 gap-3">
          {["1. Sprint", "2. Review"].map((name, i) => (
            <div key={name} className={`space-y-2 rounded-lg border p-2.5 ${i ? "border-dashed border-[#C26445] bg-[#C26445]/5" : "border-[#DCE3EA] bg-[#F4F6F8]"}`}>
              <p className="text-[11px] font-semibold">{name}</p>
              <Line w="w-full" />
              <Line w="w-3/4" />
            </div>
          ))}
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-[#F4F6F8] p-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#F2B544] text-sm">✓</span>
            <p className="text-[11px] font-semibold">3. Release</p>
          </div>
        </div>
      </Window>
    ),
  },
  {
    title: "Test",
    text: "We check devices, speed and security.",
    visual: (
      <div className="space-y-2">
        <Status text="Devices checked" mark="✓" tone="bg-[#1F2C3C] text-white" />
        <Status text="Bug caught" mark="✕" tone="bg-[#C26445] text-white" />
      </div>
    ),
  },
  {
    title: "Launch",
    text: "We publish your app and keep improving it.",
    visual: (
      <Window label="Live">
        <svg viewBox="0 0 200 64" className="h-auto w-full" fill="none" aria-hidden="true">
          <path d="M4 56C40 56 46 36 78 40S122 46 142 26S176 14 194 8" stroke="#1F2C3C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="194" cy="8" r="5" fill="#C26445" />
        </svg>
      </Window>
    ),
  },
];

export default function AppProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="w-full bg-white pb-14 pt-8 text-[#1F2C3C] sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="process-heading" style={{ fontFamily: HEADING }} className="text-center text-xl font-semibold sm:text-2xl">
          Our app development process
        </h2>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className={`flex flex-col rounded-2xl border border-[#DCE3EA] bg-gradient-to-b from-white to-[#F4F6F8] p-4 shadow-[0_14px_30px_-20px_rgba(31,44,60,0.35)] transition hover:-translate-y-0.5 hover:border-[#C26445] ${step.wide ? "sm:col-span-2" : ""}`}
            >
              {step.visual}
              <div className="mt-auto pt-4">
                <h3 style={{ fontFamily: HEADING }} className="text-lg font-semibold">
                  <span className="text-[#C26445]">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#455A65]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}