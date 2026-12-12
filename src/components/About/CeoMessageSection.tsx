import Image from "next/image";
import { Dancing_Script } from "next/font/google";

const script = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"] });

type CeoMessageProps = {
  eyebrow?: string;
  title?: string;
  name?: string;
  role?: string;
  /** Transparent-background (cut-out) PNG, e.g. "/images/ayub-liaqat.png" */
  image?: string;
  /** Each string is one paragraph */
  message?: string[];
  className?: string;
};

const defaultMessage = [
  "When we started AxelTech, we believed a business deserves a website and a growth plan built on purpose, not guesswork. Every project begins with strategy, because good design only works when it has a reason behind it.",
  "Our team brings design, technology and marketing together, so you never have to manage three different voices. We keep our advice honest, our communication clear and our work fast, clean and built to perform.",
  "Launch day is a milestone, not the finish line. We stay beside you afterwards, so your business keeps moving forward. Thank you for trusting us with something that matters to you.",
];

/* Organic pill shapes behind the portrait, in the AxelTech palette */
function Blobs() {
  return (
    <svg
      viewBox="0 0 400 480"
      className="absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden
    >
      {/* main orange mass behind head and shoulders */}
      <g className="motion-safe:animate-[ceo-float_7s_ease-in-out_infinite_alternate]">
        <rect x="60" y="40" width="270" height="190" rx="95" fill="#C26445" transform="rotate(-14 195 135)" />
      </g>
      <circle cx="245" cy="215" r="120" fill="#C26445" />

      {/* deeper orange pill on the left */}
      <g className="motion-safe:animate-[ceo-float_9s_ease-in-out_infinite_alternate-reverse]">
        <rect x="-10" y="200" width="190" height="72" rx="36" fill="#A9512F" />
      </g>

      {/* amber pill, top right */}
      <g className="motion-safe:animate-[ceo-float_8s_ease-in-out_infinite_alternate]">
        <rect x="288" y="62" width="100" height="40" rx="20" fill="#F2B544" />
      </g>

      {/* slate pills, bottom */}
      <g className="motion-safe:animate-[ceo-float_10s_ease-in-out_infinite_alternate-reverse]">
        <rect x="20" y="360" width="130" height="46" rx="23" fill="#455A65" />
      </g>
      <rect x="318" y="300" width="96" height="40" rx="20" fill="#455A65" />

      {/* small amber accent */}
      <rect x="175" y="395" width="64" height="26" rx="13" fill="#F2B544" opacity="0.9" />
    </svg>
  );
}

/* Shown only until a real photo is added */
function Silhouette() {
  return (
    <svg viewBox="0 0 200 260" className="absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" fill="none" aria-hidden>
      <circle cx="100" cy="78" r="46" fill="#1F2C3C" opacity="0.85" />
      <path d="M10 260c0-62 40-100 90-100s90 38 90 100Z" fill="#1F2C3C" opacity="0.85" />
    </svg>
  );
}

export default function CeoMessageSection({
  eyebrow = "The people behind AxelTech",
  title = "CEO Message",
  name = "Ayub Liaqat",
  role = "CEO and Founder",
  image= "/images/ceo.png",
  message = defaultMessage,
  className = "",
}: CeoMessageProps) {
  return (
    <section className={`overflow-hidden bg-white px-6 py-16 sm:py-20 ${className}`}>
      <style>{`
        @keyframes ceo-float { from { transform: translateY(-5px) } to { transform: translateY(5px) } }
      `}</style>

      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        {/* Portrait over blobs */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-sm md:max-w-none">
          <Blobs />
          {image ? (
            <Image
              src={image}
              alt={`${name}, ${role}`}
              fill
              sizes="(min-width: 768px) 440px, 90vw"
              className="object-contain object-bottom"
              priority={false}
            />
          ) : (
            <Silhouette />
          )}
        </div>

        {/* Message */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#C26445]">{eyebrow}</p>
          <h2 className={`mt-2 text-[#1F2C3C] ${script.className}`}>{title}</h2>

          {/* wavy underline */}
          <svg viewBox="0 0 96 10" className="mt-2 h-2.5 w-24" fill="none" aria-hidden>
            <path
              d="M1 5c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 18 0 12-6 16-1"
              stroke="#C26445"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#455A65] sm:text-base">
            {message.map((p, i) => (
              <p key={i} className={i === 0 ? "font-medium text-[#1F2C3C]" : ""}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-6 border-l-4 border-[#C26445] pl-4">
            <p className="text-base font-semibold text-[#1F2C3C]">{name}</p>
            <p className="text-sm font-medium text-[#C26445]">{role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}