import Link from "next/link";

type FinalCtaProps = {
  title?: string;
  subtitle?: string;
  contactLabel?: string;
  contactHref?: string;
  meetingLabel?: string;
  meetingHref?: string;
  note?: string;
  className?: string;
};

function Tick({ color = "#fff", size = 10 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} fill="none" aria-hidden>
      <path d="M2 6.3l2.5 2.5L10 3.2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Skel({ w = "100%" }: { w?: string }) {
  return <span className="block h-1.5 rounded-full bg-[#455A65]/15" style={{ width: w }} />;
}

/* Friendly robot peeking over the checklist card, waving */
function RobotPeek() {
  return (
    <svg viewBox="0 0 110 84" className="h-full w-full" fill="none" aria-hidden>
      {/* antenna */}
      <line x1="50" y1="9" x2="50" y2="15" stroke="#8FA3AE" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="6" r="3.5" fill="#F2B544" />
      {/* ears */}
      <rect x="15" y="30" width="7" height="14" rx="3.5" fill="#C26445" />
      <rect x="78" y="30" width="7" height="14" rx="3.5" fill="#C26445" />
      {/* head */}
      <rect x="21" y="15" width="58" height="44" rx="15" fill="#EEF1F4" />
      <rect x="27" y="21" width="46" height="31" rx="10" fill="#1F2C3C" />
      <circle cx="41" cy="35" r="4.8" fill="#F2B544" />
      <circle cx="59" cy="35" r="4.8" fill="#F2B544" />
      <path d="M43 44 Q50 49.5 57 44" stroke="#F2B544" strokeWidth="2.2" strokeLinecap="round" />
      {/* shoulders */}
      <rect x="24" y="62" width="52" height="30" rx="13" fill="#C26445" />
      {/* waving arm */}
      <g className="origin-[76px_70px] motion-safe:animate-[fcta-wave_1.4s_ease-in-out_infinite]">
        <path d="M76 70 L93 48" stroke="#8FA3AE" strokeWidth="7" strokeLinecap="round" />
        <circle cx="94" cy="44" r="5.5" fill="#F2B544" />
      </g>
    </svg>
  );
}

export default function FinalCtaSection({
  title = "Ready to build something that works?",
  subtitle = "Tell us about your project or book a quick call. We'll come back with a clear plan.",
  contactLabel = "Contact us",
  contactHref = "/contact",
  meetingLabel = "Book a meeting",
  meetingHref = "/book-a-meeting",
  note = "Free consultation. Reply within one business day.",
  className = "",
}: FinalCtaProps) {
  const steps = [
    { label: "Share your project brief", done: true },
    { label: "Get a tailored proposal", done: true },
    { label: "Kick off with our team", done: false },
  ];

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b from-[#EEF1F4] to-[#E2E9EE] px-6 py-16 sm:py-20 ${className}`}>
      <style>{`
        @keyframes fcta-wave { 0%,100% { transform: rotate(-10deg) } 50% { transform: rotate(14deg) } }
        @keyframes fcta-flow { to { stroke-dashoffset: -20 } }
      `}</style>

      {/* soft accents */}
      <div className="pointer-events-none absolute -left-20 top-6 h-56 w-56 rounded-full bg-[#F2B544]/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#C26445]/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-[#1F2C3C]">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[#455A65]">{subtitle}</p>
      </div>

      {/* visual */}
      <div className="relative mx-auto mt-14 md:mt-16 md:h-[250px] md:w-[760px]">
        {/* dashed arrows (desktop) */}
        <svg
          className="pointer-events-none absolute left-0 top-0 hidden h-[250px] w-[760px] md:block"
          viewBox="0 0 760 250"
          fill="none"
          aria-hidden
        >
          <defs>
            <marker id="fcta-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="#455A65" />
            </marker>
          </defs>
          <g strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round" className="motion-safe:animate-[fcta-flow_1.6s_linear_infinite]">
            <path d="M85 40 C 90 -14, 205 -6, 226 80" stroke="#455A65" markerEnd="url(#fcta-arrow)" />
            <path d="M486 196 C 520 256, 585 256, 607 182" stroke="#C26445" markerEnd="url(#fcta-arrow)" />
          </g>
        </svg>

        {/* left: the brief */}
        <div className="absolute left-0 top-[40px] z-10 hidden w-[170px] rounded-xl bg-white p-3 shadow-xl shadow-[#1F2C3C]/15 ring-1 ring-[#455A65]/10 md:block" aria-hidden>
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#455A65] to-[#1F2C3C]" />
            <div className="flex-1 space-y-1">
              <Skel w="75%" />
              <Skel w="45%" />
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            <Skel />
            <Skel w="82%" />
          </div>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-[#C26445]/15 px-2 py-0.5 text-[8px] font-bold text-[#C26445]">WEBSITE</span>
            <span className="rounded-full bg-[#F2B544]/25 px-2 py-0.5 text-[8px] font-bold text-[#8a6410]">BRAND</span>
          </div>
        </div>

        {/* center: checklist with the robot peeking over it */}
        <div className="relative mx-auto w-full max-w-[300px] md:absolute md:left-[230px] md:top-[60px] md:w-[300px]">
          <div className="absolute -top-[56px] right-3 z-0 h-[64px] w-[84px]" aria-hidden>
            <RobotPeek />
          </div>
          <ul className="relative z-10 space-y-4 rounded-2xl bg-white p-5 text-left shadow-xl shadow-[#1F2C3C]/15 ring-1 ring-[#455A65]/10" aria-label="What happens next">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-3 text-sm font-medium text-[#1F2C3C]">
                {s.done ? (
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#C26445]">
                    <Tick />
                  </span>
                ) : (
                  <span className="h-5 w-5 rounded-full border-[3px] border-[#F2B544]/30 border-t-[#F2B544] motion-safe:animate-spin" aria-hidden />
                )}
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        {/* right: phone with the finished site */}
        <div className="absolute left-[610px] top-[8px] z-10 hidden h-[200px] w-[118px] md:block" aria-hidden>
          <div className="h-full overflow-hidden rounded-[22px] border-[5px] border-[#1F2C3C] bg-white shadow-xl shadow-[#1F2C3C]/25">
            <div className="h-[72px] bg-gradient-to-br from-[#C26445] to-[#F2B544] p-2">
              <span className="grid h-4 w-4 place-items-center rounded bg-white/90 text-[8px] font-bold text-[#C26445]">A</span>
              <div className="mt-3 space-y-1">
                <span className="block h-1.5 w-3/4 rounded-full bg-white/80" />
                <span className="block h-1.5 w-1/2 rounded-full bg-white/60" />
              </div>
            </div>
            <div className="space-y-1.5 p-2">
              <Skel />
              <Skel w="80%" />
              <span className="mt-1 block h-4 w-14 rounded-full bg-[#C26445]" />
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <span className="h-9 rounded-md bg-[#EEF1F4]" />
                <span className="h-9 rounded-md bg-[#EEF1F4]" />
              </div>
            </div>
          </div>
          {/* floating status chip */}
          <div className="absolute -left-9 bottom-6 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-lg shadow-[#1F2C3C]/20 ring-1 ring-[#455A65]/10">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#F2B544]">
              <Tick color="#1F2C3C" size={9} />
            </span>
            <span className="text-[9px] font-semibold text-[#1F2C3C]">Proposal ready</span>
          </div>
        </div>
      </div>

      {/* buttons */}
      <div className="relative mt-10 flex flex-col items-center gap-3 md:mt-12">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={contactHref}
            className="group inline-flex items-center gap-2 rounded-full bg-[#C26445] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#C26445]/30 transition hover:bg-[#AD563A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:-rotate-6 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.7A8 8 0 1 1 21 12Z" />
            </svg>
            {contactLabel}
          </Link>
          <Link
            href={meetingHref}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#1F2C3C] px-6 py-2.5 text-sm font-semibold text-[#1F2C3C] transition hover:bg-[#1F2C3C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:-rotate-6 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="5" width="18" height="16" rx="3" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            {meetingLabel}
          </Link>
        </div>
        {note && <p className="text-xs font-medium text-[#455A65]">{note}</p>}
      </div>
    </section>
  );
}