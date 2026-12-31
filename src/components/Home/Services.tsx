"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

function IconRing({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex aspect-square size-12 rounded-full border border-[#455A65]/25 bg-[#FFFFFF] shadow-[inset_0_1px_0_#FFFFFF,0_6px_14px_rgba(31,44,60,0.08)] before:absolute before:-inset-2 before:rounded-full before:border before:border-[#C26445]/25">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="m-auto size-5 text-[#C26445]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}

function Copy({
  title,
  text,
  chips,
}: {
  title: string;
  text: string;
  chips?: string[];
}) {
  return (
    <div className="space-y-2">
      <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-[-0.02em] text-[#1F2C3C]">
        {title}
      </h3>
      <p className="max-w-sm font-[family-name:var(--font-inter)] text-sm leading-6 text-[#455A65]">
        {text}
      </p>
      {chips && (
        <ul className="flex flex-wrap gap-1.5 pt-1.5">
          {chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-[#455A65]/20 bg-[#F7F8FA] px-2.5 py-1 font-[family-name:var(--font-inter)] text-[11px] font-medium text-[#1F2C3C]"
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Card({
  className = "",
  d = 0,
  children,
}: {
  className?: string;
  d?: number;
  children: ReactNode;
}) {
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 5.5}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 7.5}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      onMouseMove={move}
      onMouseLeave={leave}
      className={`sv-card relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${className}`}
      style={{ ["--d" as string]: `${d}s` }}
    >
      {children}
    </div>
  );
}

const leads = [
  { n: "Sara M.", t: "Asked for a quote", c: "#C26445" },
  { n: "Daniel R.", t: "Booked a call", c: "#F2B544" },
  { n: "Priya K.", t: "Sent an enquiry", c: "#455A65" },
];

const content = [
  { t: "Reels", c: "#C26445", side: "l" },
  { t: "Posts", c: "#F2B544", side: "r" },
  { t: "Stories", c: "#455A65", side: "l" },
];

export default function ServicesSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(f);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-heading"
      className={`relative w-full overflow-hidden bg-[#FFFFFF] py-12 font-[family-name:var(--font-inter)] text-[#1F2C3C] sm:py-16 ${
        inView ? "sv-in" : ""
      }`}
    >
      <style>{`
        @keyframes svDraw { from { stroke-dashoffset: 260; } to { stroke-dashoffset: 0; } }
        @keyframes svDrop { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(70px); opacity: 0; } }
        @keyframes svPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes svRow { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
        @keyframes svSpin { to { transform: rotate(360deg); } }
        @keyframes svPing { 0% { transform: scale(1); opacity: .85; } 100% { transform: scale(2.3); opacity: 0; } }
        @keyframes svBar { 0%,100% { transform: scaleY(.82); } 50% { transform: scaleY(1); } }

        .sv-reveal { opacity: 0; transform: translateY(20px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); transition-delay: var(--d,0s); }
        .sv-in .sv-reveal { opacity: 1; transform: none; }
        @keyframes svRise { from { opacity: 0; transform: perspective(900px) translateY(28px) scale(.97); } to { opacity: 1; transform: perspective(900px) translateY(0) scale(1); } }

        .sv-card {
          --rx: 0deg; --ry: 0deg; --ty: 0px;
          opacity: 0;
          background: linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 100%);
          border-color: rgba(31,44,60,.14);
          box-shadow:
            inset 0 1.5px 0 #FFFFFF,
            inset 0 -2px 0 rgba(31,44,60,.07),
            0 2px 0 #CFD6DD,
            0 14px 28px -10px rgba(31,44,60,.16),
            0 28px 48px -24px rgba(31,44,60,.26);
          transform: perspective(900px) translateY(var(--ty)) rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform .18s ease-out, box-shadow .3s, border-color .3s;
        }
        .sv-in .sv-card { opacity: 1; animation: svRise .85s cubic-bezier(.22,1,.36,1) var(--d,0s) backwards; }
        .sv-in .sv-card:hover {
          --ty: -6px;
          border-color: rgba(194,100,69,.45);
          box-shadow:
            inset 0 1.5px 0 #FFFFFF,
            inset 0 -2px 0 rgba(194,100,69,.22),
            0 3px 0 #C26445,
            0 22px 36px -12px rgba(31,44,60,.24),
            0 44px 64px -26px rgba(194,100,69,.34);
        }
        .sv-card::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(340px circle at var(--mx,50%) var(--my,0%), rgba(242,181,68,.16), transparent 60%); }
        .sv-card:hover::after { opacity: 1; }
        .sv-el { transform-box: fill-box; transform-origin: center; }
        .sv-pulse { animation: svPulse 2.2s ease-in-out infinite; }
        .sv-spin { animation: svSpin 30s linear infinite; }
        .sv-ping { animation: svPing 1.8s ease-out infinite; }
        .sv-bar { transform-box: fill-box; transform-origin: bottom; animation: svBar 2.6s ease-in-out infinite; }
        .sv-drop { animation: svDrop 2.6s ease-in infinite; }
        .sv-line { stroke-dasharray: 260; stroke-dashoffset: 260; }
        .sv-in .sv-line { animation: svDraw 1.6s ease-out .6s forwards; }
        .sv-row { opacity: 0; }
        .sv-in .sv-row { animation: svRow .55s ease-out forwards; animation-delay: var(--d,0s); }

        @media (prefers-reduced-motion: reduce) {
          .sv-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
          .sv-card { opacity: 1 !important; animation: none !important; transform: none !important; transition: none !important; }
          .sv-card::after { display: none; }
          .sv-pulse, .sv-spin, .sv-ping, .sv-bar, .sv-drop { animation: none !important; }
          .sv-line { stroke-dashoffset: 0 !important; animation: none !important; }
          .sv-row { opacity: 1 !important; animation: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto">
          <div
            className="sv-reveal mx-auto mb-9 max-w-4xl text-center sm:mb-11"
            style={{ ["--d" as string]: "0s" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C26445]/25 bg-[#F7F8FA] px-3.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#C26445] shadow-[inset_0_1px_0_#FFFFFF]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#F2B544]"
              />
              Our Services
            </span>
            <h2
              id="services-heading"
              className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.02em] text-[#1F2C3C]"
            >
              We are one-stop solution for all your businesse needs
              searches
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-[#455A65]">
              Strategy, design, development and marketing under one roof, built
              to bring you more customers and keep them coming back. From modern
              websites to SEO and paid ads, we handle each step so you can focus
              on running your business.
            </p>
          </div>

          <div className="grid grid-cols-6 gap-5">
            {/* 1. Website design */}
            <Card
              className="col-span-full sm:col-span-3 lg:col-span-2"
              d={0.05}
            >
              <div className="rounded-xl border border-[#455A65]/15 bg-[#F7F8FA]/80 p-2.5 shadow-[inset_0_1px_0_#FFFFFF]">
                <svg
                  viewBox="0 0 240 142"
                  className="mx-auto h-36 w-full"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="4"
                    width="228"
                    height="134"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#455A65"
                    strokeOpacity=".28"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M6 14 a10 10 0 0 1 10 -10 h208 a10 10 0 0 1 10 10 v12 h-228 z"
                    fill="#1F2C3C"
                  />
                  <circle cx="19" cy="15.5" r="2.6" fill="#C26445" />
                  <circle cx="29" cy="15.5" r="2.6" fill="#F2B544" />
                  <circle cx="39" cy="15.5" r="2.6" fill="#455A65" />
                  <rect
                    x="54"
                    y="11.5"
                    width="102"
                    height="8"
                    rx="4"
                    fill="#455A65"
                    fillOpacity=".45"
                  />
                  <text
                    x="105"
                    y="17.5"
                    fontSize="5"
                    fill="#F7F8FA"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    axeltech.io
                  </text>
                  <rect
                    x="14"
                    y="34"
                    width="126"
                    height="54"
                    rx="7"
                    fill="#F7F8FA"
                    stroke="#455A65"
                    strokeOpacity=".16"
                  />
                  <rect
                    x="22"
                    y="42"
                    width="66"
                    height="5.5"
                    rx="2.75"
                    fill="#1F2C3C"
                  />
                  <rect
                    x="22"
                    y="52"
                    width="94"
                    height="3.5"
                    rx="1.75"
                    fill="#455A65"
                    opacity=".55"
                  />
                  <rect
                    x="22"
                    y="59"
                    width="76"
                    height="3.5"
                    rx="1.75"
                    fill="#455A65"
                    opacity=".4"
                  />
                  <g className="sv-el sv-pulse">
                    <rect
                      x="22"
                      y="69"
                      width="48"
                      height="10"
                      rx="5"
                      fill="#C26445"
                    />
                    <text
                      x="46"
                      y="75.8"
                      fontSize="4.8"
                      fontWeight="700"
                      fill="#FFFFFF"
                      textAnchor="middle"
                    >
                      Book Call
                    </text>
                  </g>
                  <rect
                    x="146"
                    y="34"
                    width="80"
                    height="54"
                    rx="7"
                    fill="#1F2C3C"
                  />
                  <text
                    x="155"
                    y="47"
                    fontSize="6"
                    fontWeight="700"
                    fill="#F2B544"
                  >
                    99/100
                  </text>
                  <text
                    x="155"
                    y="55"
                    fontSize="4.6"
                    fill="#F7F8FA"
                    opacity=".8"
                  >
                    Core Vitals
                  </text>
                  <polyline
                    points="154,78 168,70 182,73 198,59 218,48"
                    fill="none"
                    stroke="#F2B544"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="14"
                    y="95"
                    width="68"
                    height="34"
                    rx="6"
                    fill="#F7F8FA"
                    stroke="#455A65"
                    strokeOpacity=".16"
                  />
                  <rect
                    x="21"
                    y="102"
                    width="26"
                    height="4"
                    rx="2"
                    fill="#C26445"
                  />
                  <rect
                    x="21"
                    y="111"
                    width="50"
                    height="3"
                    rx="1.5"
                    fill="#455A65"
                    opacity=".4"
                  />
                  <rect
                    x="21"
                    y="118"
                    width="38"
                    height="3"
                    rx="1.5"
                    fill="#455A65"
                    opacity=".3"
                  />

                  <rect
                    x="88"
                    y="95"
                    width="68"
                    height="34"
                    rx="6"
                    fill="#F7F8FA"
                    stroke="#455A65"
                    strokeOpacity=".16"
                  />
                  <rect
                    x="95"
                    y="102"
                    width="30"
                    height="4"
                    rx="2"
                    fill="#1F2C3C"
                  />
                  <rect
                    x="95"
                    y="111"
                    width="48"
                    height="3"
                    rx="1.5"
                    fill="#455A65"
                    opacity=".4"
                  />
                  <rect
                    x="95"
                    y="118"
                    width="35"
                    height="3"
                    rx="1.5"
                    fill="#455A65"
                    opacity=".3"
                  />

                  <rect
                    x="162"
                    y="95"
                    width="64"
                    height="34"
                    rx="6"
                    fill="#1F2C3C"
                  />
                  <text
                    x="194"
                    y="111"
                    fontSize="7.2"
                    fontWeight="700"
                    fill="#F2B544"
                    textAnchor="middle"
                  >
                    SSR + CMS
                  </text>
                  <text
                    x="194"
                    y="121"
                    fontSize="4.6"
                    fill="#F7F8FA"
                    opacity=".75"
                    textAnchor="middle"
                  >
                    Edge Ready
                  </text>
                </svg>
              </div>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </IconRing>
                <Copy
                  title="Website Design"
                  text="Fast, modern websites that turn visitors into customers."
                  chips={["Mobile-first", "Fast loading", "Built to convert"]}
                />
              </div>
            </Card>

            {/* 2. SEO */}
            <Card
              className="col-span-full sm:col-span-3 lg:col-span-2"
              d={0.15}
            >
              <div className="rounded-xl border border-[#455A65]/15 bg-[#F7F8FA]/80 p-2.5 shadow-[inset_0_1px_0_#FFFFFF]">
                <svg
                  viewBox="0 0 240 142"
                  className="mx-auto h-36 w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="sv-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F2B544" stopOpacity=".38" />
                      <stop offset="100%" stopColor="#C26445" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="6"
                    y="4"
                    width="228"
                    height="25"
                    rx="7"
                    fill="#1F2C3C"
                  />
                  <circle cx="20" cy="16.5" r="3.6" fill="#F2B544" />
                  <circle
                    cx="20"
                    cy="16.5"
                    r="3.6"
                    fill="#F2B544"
                    className="sv-el sv-ping"
                  />
                  <text
                    x="31"
                    y="19.2"
                    fontSize="6.6"
                    fontWeight="700"
                    fill="#FFFFFF"
                    letterSpacing="0.06em"
                  >
                    LIVE SERP
                  </text>
                  <rect
                    x="156"
                    y="9.5"
                    width="70"
                    height="14"
                    rx="7"
                    fill="#C26445"
                  />
                  <text
                    x="191"
                    y="18.8"
                    fontSize="6.2"
                    fontWeight="700"
                    fill="#FFFFFF"
                    textAnchor="middle"
                  >
                    POS #1 • +142%
                  </text>

                  <rect
                    x="6"
                    y="35"
                    width="228"
                    height="103"
                    rx="9"
                    fill="#FFFFFF"
                    stroke="#455A65"
                    strokeOpacity=".2"
                  />
                  <path
                    d="M16 116 L50 105 L86 110 L122 86 L158 72 L196 56 L224 49 L224 128 L16 128 Z"
                    fill="url(#sv-area)"
                  />
                  <polyline
                    className="sv-line"
                    points="16,116 50,105 86,110 122,86 158,72 196,56 224,49"
                    fill="none"
                    stroke="#C26445"
                    strokeWidth="2.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <rect
                    x="18"
                    y="118"
                    width="13"
                    height="11"
                    rx="2"
                    fill="#455A65"
                    opacity=".45"
                    className="sv-el sv-bar"
                  />
                  <rect
                    x="37"
                    y="113"
                    width="13"
                    height="16"
                    rx="2"
                    fill="#455A65"
                    opacity=".6"
                    className="sv-el sv-bar"
                  />
                  <rect
                    x="56"
                    y="106"
                    width="13"
                    height="23"
                    rx="2"
                    fill="#1F2C3C"
                    className="sv-el sv-bar"
                  />
                  <rect
                    x="75"
                    y="97"
                    width="13"
                    height="32"
                    rx="2"
                    fill="#C26445"
                    className="sv-el sv-bar"
                  />
                  <rect
                    x="94"
                    y="88"
                    width="13"
                    height="41"
                    rx="2"
                    fill="#F2B544"
                    className="sv-el sv-bar"
                  />

                  <rect
                    x="136"
                    y="96"
                    width="90"
                    height="33"
                    rx="6"
                    fill="#1F2C3C"
                  />
                  <text
                    x="145"
                    y="110"
                    fontSize="6.4"
                    fill="#F2B544"
                    fontWeight="700"
                  >
                    CTR 18.4%
                  </text>
                  <text x="145" y="121" fontSize="5.2" fill="#F7F8FA">
                    Indexed 24/7
                  </text>
                  <circle
                    cx="214"
                    cy="112"
                    r="4.2"
                    fill="#F2B544"
                    className="sv-el sv-pulse"
                  />
                </svg>
              </div>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </IconRing>
                <Copy
                  title="SEO"
                  text="Rank higher on Google and get found by people ready to buy."
                  chips={["Keyword research", "On-page SEO", "Local SEO"]}
                />
              </div>
            </Card>

            {/* 3. Ad funnels */}
            <Card
              className="col-span-full sm:col-span-3 lg:col-span-2"
              d={0.25}
            >
              <div className="rounded-xl border border-[#455A65]/15 bg-[#F7F8FA]/80 p-2.5 shadow-[inset_0_1px_0_#FFFFFF]">
                <svg
                  viewBox="0 0 240 142"
                  className="mx-auto h-36 w-full"
                  aria-hidden="true"
                >
                  <path d="M22 12 H218 L188 52 H52 Z" fill="#1F2C3C" />
                  <path d="M56 58 H184 L164 95 H76 Z" fill="#C26445" />
                  <path d="M80 101 H160 L148 134 H92 Z" fill="#F2B544" />
                  <text
                    x="120"
                    y="36"
                    fontSize="10"
                    fontWeight="700"
                    fill="#FFFFFF"
                    textAnchor="middle"
                    className="font-[family-name:var(--font-manrope)]"
                  >
                    Clicks • 4.8% CTR
                  </text>
                  <text
                    x="120"
                    y="81"
                    fontSize="10"
                    fontWeight="700"
                    fill="#FFFFFF"
                    textAnchor="middle"
                    className="font-[family-name:var(--font-manrope)]"
                  >
                    Leads • -31% CPA
                  </text>
                  <text
                    x="120"
                    y="122"
                    fontSize="10"
                    fontWeight="700"
                    fill="#1F2C3C"
                    textAnchor="middle"
                    className="font-[family-name:var(--font-manrope)]"
                  >
                    Sales • 3.8x ROAS
                  </text>
                  {[66, 120, 174].map((x, i) => (
                    <circle
                      key={x}
                      className="sv-drop"
                      cx={x}
                      cy="4"
                      r="3"
                      fill="#F2B544"
                      style={{ animationDelay: `${i * 0.8}s` }}
                    />
                  ))}
                </svg>
              </div>
              <div className="mt-5 space-y-3">
                <IconRing>
                  <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
                </IconRing>
                <Copy
                  title="Ad Funnels"
                  text="Paid ads that reach the right people and convert."
                  chips={["Google Ads", "Meta Ads", "Retargeting"]}
                />
              </div>
            </Card>

            {/* 4. Lead generation */}
            <Card className="col-span-full lg:col-span-3" d={0.1}>
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="relative z-10 flex flex-col justify-between space-y-10">
                  <IconRing>
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14.3c2.2.7 3.5 2.6 3.5 5.7" />
                  </IconRing>
                  <Copy
                    title="Lead Generation"
                    text="A steady flow of enquiries, ready to become clients."
                    chips={["Landing pages", "Forms & chat", "Follow-up"]}
                  />
                </div>
                <div className="relative -mb-7 -mr-7 rounded-tl-2xl border-l border-t border-[#455A65]/20 bg-[#F7F8FA] p-4 pt-8 sm:ml-2">
                  <div className="absolute left-3 top-2.5 flex gap-1">
                    <span className="size-2 rounded-full bg-[#C26445]" />
                    <span className="size-2 rounded-full bg-[#F2B544]" />
                    <span className="size-2 rounded-full bg-[#455A65]" />
                  </div>
                  <ul className="space-y-2.5">
                    {leads.map((l, i) => (
                      <li
                        key={l.n}
                        className="sv-row flex items-center gap-2.5 rounded-xl border border-[#455A65]/15 bg-[#FFFFFF] p-2.5 shadow-sm"
                        style={{ ["--d" as string]: `${0.8 + i * 0.25}s` }}
                      >
                        <span
                          style={{
                            background: l.c,
                            color: l.c === "#F2B544" ? "#1F2C3C" : "#FFFFFF",
                          }}
                          className="flex size-8 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-manrope)] text-xs font-bold"
                        >
                          {l.n[0]}
                        </span>
                        <span className="min-w-0 leading-tight">
                          <span className="block truncate font-[family-name:var(--font-manrope)] text-xs font-semibold text-[#1F2C3C]">
                            {l.n}
                          </span>
                          <span className="block truncate text-[11px] text-[#455A65]">
                            {l.t}
                          </span>
                        </span>
                        <span className="ml-auto rounded-full bg-[#C26445]/12 px-2 py-0.5 text-[10px] font-semibold text-[#C26445]">
                          New
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* 5. Social & content */}
            <Card className="col-span-full lg:col-span-3" d={0.2}>
              <div className="grid h-full gap-6 sm:grid-cols-2">
                <div className="relative z-10 flex flex-col justify-between space-y-10">
                  <IconRing>
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M8 9.5h8M8 12.5h5" />
                  </IconRing>
                  <Copy
                    title="Social & Content"
                    text="Content that builds trust and keeps you top of mind."
                    chips={["Content plans", "Short video", "Community"]}
                  />
                </div>
                <div className="relative mt-2 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:bg-[#455A65]/25 sm:-my-7 sm:-mr-7">
                  <div className="relative flex h-full flex-col justify-center space-y-6 py-6">
                    {content.map((c, i) => (
                      <div
                        key={c.t}
                        className={`sv-row relative flex w-[calc(50%+0.875rem)] items-center gap-2 ${
                          c.side === "l"
                            ? "justify-end"
                            : "ml-[calc(50%-0.875rem)]"
                        }`}
                        style={{ ["--d" as string]: `${0.9 + i * 0.25}s` }}
                      >
                        {c.side === "l" && (
                          <span className="rounded-lg border border-[#455A65]/20 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1F2C3C] shadow-sm">
                            {c.t}
                          </span>
                        )}
                        <span
                          className="size-7 shrink-0 rounded-full ring-4 ring-[#FFFFFF]"
                          style={{ background: c.c }}
                        />
                        {c.side === "r" && (
                          <span className="rounded-lg border border-[#455A65]/20 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#1F2C3C] shadow-sm">
                            {c.t}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div
            className="sv-reveal relative mt-5 flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 p-6 text-center shadow-[0_24px_48px_-20px_rgba(31,44,60,.5)] sm:flex-row sm:p-7 sm:text-left"
            style={{
              ["--d" as string]: "0.35s",
              background: "linear-gradient(120deg,#1F2C3C 0%,#455A65 100%)",
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-[#F2B544]/20 blur-2xl"
            />
            <div className="relative">
              <p className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-white">
                Not sure where to start?
              </p>
              <p className="mt-1 text-sm text-white/75">
                Book a free call and we&apos;ll map the right mix for your
                business.
              </p>
            </div>
            <a
              href="#contact"
              className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C26445] px-7 py-3 font-[family-name:var(--font-manrope)] text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="3" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Book a meeting
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
