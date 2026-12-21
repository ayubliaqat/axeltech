import Image from "next/image";
import { Dancing_Script } from "next/font/google";

const script = Dancing_Script({ subsets: ["latin"], weight: ["700"] });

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
    <section className={`w-full overflow-hidden bg-white py-12 text-navy sm:py-16 ${className}`}>
      <style>{`
        @keyframes ceo-float { from { transform: translateY(-7px) } to { transform: translateY(7px) } }
        @media (prefers-reduced-motion: reduce) { .ceo-move { animation: none !important } }
      `}</style>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 xl:px-16">
        <div className="relative mx-auto aspect-[5/6] w-full max-w-sm lg:col-span-5 lg:max-w-md">
          <svg viewBox="0 0 760 640" className="absolute left-1/2 top-1/2 w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="ceo-blob" x1=".85" y1=".05" x2=".2" y2="1">
                <stop offset="0%" stopColor="#62787F" />
                <stop offset="40%" stopColor="#455A65" />
                <stop offset="75%" stopColor="#2B424F" />
                <stop offset="100%" stopColor="#1F2C3C" />
              </linearGradient>
            </defs>
            <path
              className="ceo-move" style={{ animation: "ceo-float 7s ease-in-out infinite alternate" }}
              d="M560 40C620 10 700 30 725 90C750 150 715 205 655 215C595 225 540 195 530 135C522 90 530 55 560 40Z"
              fill="#8DA0A8" opacity=".55"
            />
            <path
              d="M130 95C215 15 360 25 450 70C520 105 560 85 620 120C705 170 745 280 715 390C685 500 590 585 440 600C300 614 205 585 120 520C45 462 20 350 40 250C55 175 85 130 130 95Z"
              fill="url(#ceo-blob)"
            />
            <circle cx="55" cy="130" r="11" fill="none" stroke="#62787F" strokeWidth="5" />
            <circle cx="22" cy="330" r="5" fill="#455A65" />
            <circle cx="742" cy="470" r="6" fill="#62787F" />
          </svg>
          <Image
            src={image}
            alt={`${name}, ${role}`}
            fill
            sizes="(min-width: 1024px) 448px, 90vw"
            className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(31,44,60,.35)]"
          />
          <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-xl bg-navy px-6 py-3 text-center shadow-[0_16px_32px_-12px_rgba(31,44,60,.6)]">
            <p className="text-base text-white" style={{ fontWeight: 600 }}>{name}</p>
            <p className="text-xs text-[#F2B544]">{role}</p>
          </div>
        </div>

        <div className="relative mt-4 lg:col-span-7 lg:mt-0">
          <span aria-hidden="true" className="pointer-events-none absolute -top-10 right-0 select-none font-serif text-[180px] leading-none text-burnt-orange/10">
            ”
          </span>
          <h2 className="relative text-navy">{title}</h2>

          <blockquote className="relative mt-6">
            <p className="border-l-4 border-burnt-orange pl-4 text-xl leading-8 text-navy sm:text-2xl sm:leading-9" style={{ fontWeight: 600 }}>
              {statement}
            </p>
            <div className="mt-6 max-w-2xl space-y-4 text-sm leading-7 text-slate">
              {message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </blockquote>

          <p className={`${script.className} mt-6 -rotate-3 text-4xl text-burnt-orange`} aria-hidden="true">
            {name}
          </p>
        </div>
      </div>
    </section>
  );
}