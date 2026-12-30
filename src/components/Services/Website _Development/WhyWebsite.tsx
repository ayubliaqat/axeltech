import Link from "next/link";
import type { ReactNode } from "react";

const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

type Tone = "navy" | "amber" | "light" | "orange";

const TONES: Record<Tone, { card: string; title: string; text: string; badge: string }> = {
  navy: {
    card: "bg-gradient-to-br from-[#1F2C3C] to-[#111A24] shadow-[#1F2C3C]/25",
    title: "text-white",
    text: "text-slate-300",
    badge: "bg-white/10 text-slate-200 border-white/15",
  },
  orange: {
    card: "bg-gradient-to-br from-[#C26445] to-[#7E3822] shadow-[#C26445]/25",
    title: "text-white",
    text: "text-white/85",
    badge: "bg-white/15 text-white border-white/20",
  },
  amber: {
    card: "bg-gradient-to-br from-[#FFD277] to-[#F2B544] shadow-[#F2B544]/35",
    title: "text-[#1F2C3C]",
    text: "text-[#1F2C3C]/80",
    badge: "bg-[#1F2C3C]/10 text-[#1F2C3C] border-[#1F2C3C]/15",
  },
  light: {
    card: "border border-[#455A65]/15 bg-gradient-to-br from-white to-[#EEF2F4] shadow-[#455A65]/15",
    title: "text-[#1F2C3C]",
    text: "text-[#455A65]",
    badge: "bg-[#1F2C3C]/5 text-[#1F2C3C] border-[#1F2C3C]/10",
  },
};

function Card({
  tone,
  title,
  text,
  className,
  children,
}: {
  tone: Tone;
  title: string;
  text: string;
  className: string;
  children: ReactNode;
}) {
  const t = TONES[tone];

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-xl transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl sm:p-7 ${t.card} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F2B544]/25 blur-3xl transition duration-700 group-hover:scale-150"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-[130%]"
      />
      <div className="relative">
        <h3 style={{ fontFamily: HEADING_FONT }} className={`text-xl font-bold tracking-tight ${t.title}`}>
          {title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${t.text}`}>{text}</p>
      </div>
      <div
        aria-hidden="true"
        className="relative mt-6 flex min-h-[220px] w-full flex-1 items-center justify-center"
      >
        {children}
      </div>
    </article>
  );
}

const float = (delay: number) => ({ animation: `why-float 4s ease-in-out ${delay}s infinite` });
const pop = (delay: number) => ({
  animation: `why-pop 6s ease-in-out ${delay}s infinite both`,
});

export default function WhyWebsite() {
  return (
    <section className="why-root relative w-full overflow-hidden bg-white py-14 sm:py-20">
      <style>{`
        @keyframes why-float { 50% { transform: translateY(-7px); } }
        @keyframes why-pop { 0% { opacity: 0; transform: translateY(12px) scale(0.94); } 10%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-6px); } }
        @keyframes why-ring { from { transform: scale(0.55); opacity: 0.9; } to { transform: scale(1.55); opacity: 0; } }
        @keyframes why-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .why-root, .why-root * { animation: none !important; transition: none !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#C26445]/40 bg-[#C26445]/10 px-4 py-1 text-xs font-semibold text-[#C26445]">
            The real problem
          </span>
          <h2
            style={{ fontFamily: HEADING_FONT }}
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#1F2C3C] sm:text-4xl lg:text-5xl"
          >
            No Website? <span className="text-[#C26445]">Online, You Don’t Exist</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#455A65] sm:text-base">
            People search online before they choose. If there is nothing to find, they pick a business they can see.
          </p>
        </header>

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Card
            tone="navy"
            className="lg:col-span-3"
            title="They search, and find your competitors"
            text="Your customer is ready to buy, but your business is nowhere in the results."
          >
            <div className="w-full max-w-sm space-y-2.5">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-[#1F2C3C] shadow-lg">
                <span>🔍</span>
                <span>best service near me</span>
              </div>
              {[
                { name: "Competitor One", rating: "★★★★★" },
                { name: "Competitor Two", rating: "★★★★☆" },
              ].map((item, i) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur"
                  style={pop(0.3 + i * 0.4)}
                >
                  <span className="text-sm font-semibold text-white">{item.name}</span>
                  <span className="text-xs text-[#F2B544]">{item.rating}</span>
                </div>
              ))}
              <div
                className="rounded-xl border-2 border-dashed border-[#E8925A] px-4 py-2.5 text-center text-sm font-bold text-[#E8925A]"
                style={pop(1.3)}
              >
                Your business: not found
              </div>
            </div>
          </Card>

          <Card
            tone="orange"
            className="lg:col-span-3"
            title="No presence, no trust"
            text="With nothing to check, people wonder whether you are still open or even real."
          >
            <div className="flex w-full max-w-sm flex-col items-center gap-4">
              <div className="relative flex h-36 w-36 items-center justify-center">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute inset-0 rounded-full border-2 border-white/60"
                    style={{ animation: `why-ring 3s ease-out ${i}s infinite both` }}
                  />
                ))}
                <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl font-extrabold text-[#C26445] shadow-2xl">
                  ?
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <span
                  className="rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#1F2C3C] shadow-lg"
                  style={float(0)}
                >
                  Are they open?
                </span>
                <span
                  className="rounded-xl bg-[#1F2C3C] px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
                  style={float(1.5)}
                >
                  Can I trust them?
                </span>
              </div>
            </div>
          </Card>

          <Card
            tone="light"
            className="lg:col-span-2"
            title="Questions go unanswered"
            text="People want prices and details at night too. Silence sends them elsewhere."
          >
            <div className="w-full max-w-[260px] space-y-2.5">
              {["What are your prices?", "Can I book for tomorrow?"].map((msg, i) => (
                <div
                  key={msg}
                  className="w-fit rounded-2xl rounded-bl-sm border border-[#1F2C3C]/10 bg-white px-4 py-2.5 text-xs font-medium text-[#1F2C3C] shadow-md"
                  style={pop(i)}
                >
                  {msg}
                </div>
              ))}
              <div
                className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#C26445] px-4 py-2.5 text-xs font-semibold text-white shadow-md"
                style={pop(2.4)}
              >
                🌙 No reply… they left
              </div>
            </div>
          </Card>

          <Card
            tone="amber"
            className="lg:col-span-2"
            title="Social media is rented space"
            text="Reach can drop or an account can be locked. A website is a home you control."
          >
            <div className="relative flex h-40 w-40 items-center justify-center">
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#1F2C3C]/35"
                style={{ animation: "why-spin 16s linear infinite" }}
              >
                {["♥", "💬", "↗"].map((icon, i) => (
                  <span
                    key={icon}
                    className={`absolute flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm text-[#C26445] shadow-md ${
                      ["-top-4 left-1/2 -translate-x-1/2", "bottom-2 left-0", "bottom-2 right-0"][i]
                    }`}
                  >
                    {icon}
                  </span>
                ))}
              </div>
              <span className="relative text-5xl" style={float(0)}>
                🔒
              </span>
            </div>
          </Card>

          <Card
            tone="navy"
            className="md:col-span-2 lg:col-span-2"
            title="The fix: your own website"
            text="Be found, look credible and take enquiries at any hour."
          >
            <div className="w-full max-w-[270px]" style={float(0.5)}>
              <div className="overflow-hidden rounded-xl bg-white shadow-2xl shadow-[#F2B544]/25">
                <div className="flex items-center gap-1.5 bg-[#EEF2F4] px-3 py-2">
                  {["#C26445", "#F2B544", "#455A65"].map((c) => (
                    <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <div className="p-4">
                  <b className="block text-sm text-[#1F2C3C]">Your Business</b>
                  <span className="mt-1 block text-xs text-[#455A65]">Open online, day and night</span>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#F2B544] px-3.5 py-1.5 text-xs font-bold text-[#1F2C3C]">
                      Book now
                    </span>
                    <span
                      className="inline-flex items-center rounded-full bg-[#C26445] px-3 py-1.5 text-[11px] font-bold text-white shadow-md"
                      style={pop(1)}
                    >
                      🔔 New enquiry
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact-us"
            className="inline-flex h-12 items-center rounded-full bg-[#1F2C3C] px-8 text-sm font-bold text-white shadow-xl shadow-[#1F2C3C]/25 transition hover:-translate-y-1 hover:bg-[#C26445]"
          >
            Get your business online
          </Link>
        </div>
      </div>
    </section>
  );
}