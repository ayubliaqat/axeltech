import Link from "next/link";
import type { ReactNode } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

type Tone = "navy" | "amber" | "light" | "orange";

const TONES: Record<Tone, { card: string; title: string; text: string }> = {
  navy: { card: "bg-gradient-to-br from-[#1F2C3C] to-[#111A24] shadow-[#1F2C3C]/30", title: "text-white", text: "text-slate-300" },
  orange: { card: "bg-gradient-to-br from-[#C26445] to-[#7E3822] shadow-[#C26445]/30", title: "text-white", text: "text-white/85" },
  amber: { card: "bg-gradient-to-br from-[#FFD277] to-[#F2B544] shadow-[#F2B544]/40", title: "text-[#1F2C3C]", text: "text-[#1F2C3C]/80" },
  light: { card: "border border-[#455A65]/15 bg-gradient-to-br from-white to-[#EEF2F4] shadow-[#455A65]/15", title: "text-[#1F2C3C]", text: "text-[#455A65]" },
};

function Card({ tone, title, text, className, children }: { tone: Tone; title: string; text: string; className: string; children: ReactNode }) {
  const t = TONES[tone];

  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-3xl p-5 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl sm:p-7 ${t.card} ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F2B544]/30 blur-3xl transition duration-700 group-hover:scale-150" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-[130%]" />
      <h3 style={{ fontFamily: HEADING_FONT }} className={`relative text-xl font-bold ${t.title}`}>{title}</h3>
      <p className={`relative mt-2 text-sm leading-relaxed ${t.text}`}>{text}</p>
      <div aria-hidden="true" className="relative mt-6 flex min-h-[200px] flex-1 items-center justify-center">{children}</div>
    </article>
  );
}

const float = (delay: number) => ({ animation: `why-float 4s ease-in-out ${delay}s infinite` });
const pop = (delay: number) => ({ animation: `why-pop 6s ease-in-out ${delay}s infinite both` });

export default function WhyWebsite() {
  return (
    <section className="why-root relative w-full overflow-hidden bg-white py-14 sm:py-20">
      <style>{`
        @keyframes why-float { 50% { transform: translateY(-8px); } }
        @keyframes why-pop { 0% { opacity: 0; transform: translateY(16px) scale(0.85); } 10%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-8px); } }
        @keyframes why-ring { from { transform: scale(0.5); opacity: 1; } to { transform: scale(1.7); opacity: 0; } }
        @keyframes why-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .why-root, .why-root * { animation: none !important; transition: none !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#C26445]/40 bg-[#C26445]/10 px-4 py-1 text-xs font-semibold text-[#C26445]">
            The real problem
          </span>
          <h2 style={{ fontFamily: HEADING_FONT }} className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#1F2C3C] sm:text-4xl lg:text-5xl">
            No Website? <span className="text-[#C26445]">Online, You Don’t Exist</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#455A65] sm:text-base">
            People search online before they choose. If there is nothing to find, they pick a business they can see.
          </p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Card tone="navy" className="lg:col-span-3" title="They search, and find your competitors" text="Your customer is ready to buy, but your business is nowhere in the results.">
            <div className="w-full max-w-sm space-y-2.5">
              <div className="rounded-full bg-white px-4 py-2.5 text-xs font-medium text-[#1F2C3C] shadow-lg">🔍 best service near me</div>
              {["Competitor One", "Competitor Two"].map((name, i) => (
                <div key={name} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur" style={pop(0.3 + i * 0.4)}>
                  <span className="text-sm font-semibold text-white">{name}</span>
                  <span className="text-xs text-[#F2B544]">★★★★★</span>
                </div>
              ))}
              <div className="rounded-xl border-2 border-dashed border-[#E8925A] px-4 py-3 text-center text-sm font-bold text-[#E8925A]" style={pop(1.3)}>
                Your business: not found
              </div>
            </div>
          </Card>

          <Card tone="orange" className="lg:col-span-3" title="No presence, no trust" text="With nothing to check, people wonder whether you are still open or even real.">
            <div className="relative flex h-44 w-44 items-center justify-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="absolute inset-0 rounded-full border-2 border-white/60" style={{ animation: `why-ring 3s ease-out ${i}s infinite both` }} />
              ))}
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl font-extrabold text-[#C26445] shadow-2xl">?</span>
              <span className="absolute -left-10 top-2 whitespace-nowrap rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#1F2C3C] shadow-xl" style={float(0)}>Are they open?</span>
              <span className="absolute -right-10 bottom-4 whitespace-nowrap rounded-xl bg-[#1F2C3C] px-3 py-2 text-xs font-semibold text-white shadow-xl" style={float(1.5)}>Can I trust them?</span>
            </div>
          </Card>

          <Card tone="light" className="lg:col-span-2" title="Questions go unanswered" text="People want prices and details at night too. Silence sends them elsewhere.">
            <div className="w-full max-w-[250px] space-y-2.5">
              {["What are your prices?", "Can I book for tomorrow?"].map((msg, i) => (
                <div key={msg} className="w-fit rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-xs font-medium text-[#1F2C3C] shadow-lg" style={pop(i)}>
                  {msg}
                </div>
              ))}
              <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#C26445] px-4 py-2.5 text-xs font-semibold text-white shadow-lg" style={pop(2.4)}>
                🌙 No reply… they left
              </div>
            </div>
          </Card>

          <Card tone="amber" className="lg:col-span-2" title="Social media is rented space" text="Reach can drop or an account can be locked. A website is a home you control.">
            <div className="relative flex h-40 w-40 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#1F2C3C]/40" style={{ animation: "why-spin 14s linear infinite" }}>
                {["♥", "💬", "↗"].map((icon, i) => (
                  <span key={icon} className={`absolute flex h-10 w-10 items-center justify-center rounded-full bg-white text-base text-[#C26445] shadow-lg ${["-top-5 left-[60px]", "bottom-2 -left-2", "bottom-2 -right-2"][i]}`}>
                    {icon}
                  </span>
                ))}
              </div>
              <span className="text-6xl" style={float(0)}>🔒</span>
            </div>
          </Card>

          <Card tone="navy" className="md:col-span-2 lg:col-span-2" title="The fix: your own website" text="Be found, look credible and take enquiries at any hour.">
            <div className="w-full max-w-[260px]" style={float(0.5)}>
              <div className="overflow-hidden rounded-xl bg-white shadow-2xl shadow-[#F2B544]/30">
                <div className="flex gap-1.5 bg-[#EEF2F4] px-3 py-2">
                  {["#C26445", "#F2B544", "#455A65"].map((c) => (
                    <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <div className="p-4">
                  <b className="block text-sm text-[#1F2C3C]">Your Business</b>
                  <span className="mt-1 block text-xs text-[#455A65]">Open online, day and night</span>
                  <span className="mt-3 inline-block rounded-full bg-[#F2B544] px-4 py-1.5 text-xs font-bold text-[#1F2C3C]">Book now</span>
                </div>
              </div>
              <div className="ml-auto -mt-3 mr-[-8px] w-fit rounded-xl bg-[#C26445] px-3 py-2 text-xs font-bold text-white shadow-xl" style={pop(1)}>
                🔔 New enquiry
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-10 text-center">
          <Link href="/contact-us" className="inline-flex h-12 items-center rounded-full bg-[#1F2C3C] px-8 text-sm font-bold text-white shadow-xl shadow-[#1F2C3C]/25 transition hover:-translate-y-1 hover:bg-[#C26445]">
            Get your business online
          </Link>
        </div>
      </div>
    </section>
  );
}