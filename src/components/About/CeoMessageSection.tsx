
import Image from "next/image";
import { Dancing_Script } from "next/font/google";

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

type CeoMessageProps = {
  title?: string;
  name?: string;
  role?: string;
  /** Transparent-background (cut-out) PNG */
  image?: string;
  statement?: string;
  message?: string[];
  className?: string;
};

const defaultMessage = [
  "I started AxelTech with a clear belief: a business deserves a website and a growth plan built on purpose, not guesswork. That is why every project begins with strategy, so each design and marketing decision has a reason behind it.",
  "We bring design, technology and marketing into one team, so you never have to coordinate three different voices. I expect our advice to be honest, our communication clear and our work built to perform.",
  "For us, launch day is a milestone, not the finish line. We stay with you as your business grows, and I thank you for trusting us with something that matters to you.",
];

export default function CeoMessageSection({
  title = "CEO Message",
  name = "Ayub Liaqat",
  role = "CEO and Founder, AxelTech",
  image = "/images/ceo.png",
  statement = "Your growth is the measure of our work.",
  message = defaultMessage,
  className = "",
}: CeoMessageProps) {
  return (
    <section
      className={`w-full overflow-hidden bg-white py-8 font-sans text-navy sm:py-12 ${className}`}
    >
      <style>{`
        @keyframes ceo-float {
          from { transform: translateX(-6px); }
          to { transform: translateX(6px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ceo-move {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 xl:px-16">
        {/* CEO Image */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-sm pb-4 lg:col-span-5 lg:max-w-md">
          <svg
            viewBox="0 0 500 600"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <g fill="#455A65">
              <rect x="80" y="150" width="340" height="390" rx="140" />
              <rect x="200" y="95" width="280" height="70" rx="35" />
              <rect x="125" y="125" width="180" height="80" rx="40" />
              <rect x="300" y="270" width="210" height="72" rx="36" />
              <rect x="25" y="250" width="170" height="64" rx="32" />
              <rect x="330" y="390" width="140" height="40" rx="20" />
            </g>

            <g
              className="ceo-move"
              style={{
                animation: "ceo-float 6s ease-in-out infinite alternate",
              }}
            >
              <rect
                x="-10"
                y="420"
                width="100"
                height="28"
                rx="14"
                fill="#C26445"
              />
              <rect
                x="30"
                y="470"
                width="150"
                height="44"
                rx="22"
                fill="#F2B544"
              />
              <rect
                x="400"
                y="200"
                width="100"
                height="26"
                rx="13"
                fill="#F2B544"
              />
              <rect
                x="385"
                y="455"
                width="110"
                height="34"
                rx="17"
                fill="#C26445"
              />
            </g>
          </svg>

          <Image
            src={image}
            alt={`${name}, ${role}`}
            fill
            sizes="(min-width: 1024px) 448px, 90vw"
            className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(31,44,60,.35)]"
          />

          <div className="absolute bottom-0 left-1/2 w-max -translate-x-1/2 rounded-xl bg-navy px-6 py-3 text-center shadow-[0_16px_32px_-12px_rgba(31,44,60,.6)]">
            <p className="font-heading text-base font-semibold text-white">
              {name}
            </p>

            <p className="font-sans text-xs text-amber">
              {role}
            </p>
          </div>
        </div>

        {/* CEO Message */}
        <div className="relative mt-4 lg:col-span-7 lg:mt-0">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-0 select-none font-serif text-[180px] leading-none text-burnt-orange/10"
          >
            ”
          </span>

          <h2 className="relative font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {title}
          </h2>

          <blockquote className="relative mt-6">
            <p className="border-l-4 border-burnt-orange pl-4 font-heading text-xl font-semibold leading-8 text-navy sm:text-2xl sm:leading-9">
              {statement}
            </p>

            <div className="mt-6 max-w-2xl space-y-4 font-sans text-sm leading-7 text-slate sm:text-base">
              {message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </blockquote>

          {/* Decorative signature */}
          <p
            className={`${script.className} mt-6 -rotate-3 text-4xl text-burnt-orange`}
            aria-hidden="true"
          >
            {name}
          </p>
        </div>
      </div>
    </section>
  );
}
