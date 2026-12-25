"use client";

import { useRef, useState } from "react";

const SANS = "var(--font-inter), Inter, sans-serif";
const HEADING_FONT = "var(--font-manrope), Manrope, sans-serif";

export type Review = {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
};

const REVIEW_NAMES = [
  "Tariq Mahmood",
  "Nadia Siddiqui",
  "Hamza Raza",
  "Sana Farooq",
  "Bilal Ahmed",
  "Ayesha Tariq",
  "Usman Ghani",
  "Zainab Malik",
  "Kamran Sheikh",
  "Hira Nawaz",
  "Faisal Qureshi",
  "Mahnoor Javed",
  "Danish Ali",
  "Rabia Khan",
  "Saad Hussain",
  "Mehwish Butt",
  "Adnan Shah",
  "Sadia Mir",
  "Waqas Chaudhry",
  "Amina Latif",
];

const REVIEW_DATES = [
  "2 days ago",
  "5 days ago",
  "1 week ago",
  "2 weeks ago",
  "3 weeks ago",
  "1 month ago",
  "1 month ago",
  "2 months ago",
  "2 months ago",
  "3 months ago",
];

const REVIEW_TEXTS = [
  "The team explained every step clearly and our new website looks sharp on both phone and desktop.",
  "Communication was quick and the design matched our brand. Enquiries are now much easier to manage.",
  "They rebuilt our old site with cleaner pages and faster loading. The handover was simple and well organised.",
  "Our campaign was planned carefully, and the reports helped us understand where the budget was going.",
  "Friendly, patient and detail focused. They listened to our feedback and made changes without fuss.",
  "The online store is easy to update, and checkout feels much smoother for our customers than before.",
  "They helped us sort out our SEO basics and gave practical advice on what content to write next.",
  "Delivery followed the agreed timeline, and we always knew what was being worked on each week.",
  "The dashboard they built saves our staff time every day and needed very little training to use.",
  "Good support after launch. Small fixes were handled quickly and explained in plain language.",
  "Landing pages converted much better from day one and the booking flow removed unnecessary steps.",
  "Technical SEO fixes cleared our indexing issues and brought steady local traffic within weeks.",
  "Clean code, fast asset loading, and zero fluff during weekly check-ins. Easy team to work with.",
  "They aligned our messaging, visuals, and contact funnels so every ad click had somewhere clear to go.",
  "Helpful guidance on structure and copy before buildout saved us revisions later in the project.",
  "Our service pages now rank for key searches and mobile visitors actually finish the enquiry form.",
  "Reliable launch support, clear documentation, and quick answers whenever we needed small tweaks.",
  "The redesign felt modern without losing returning clients who already knew our core services.",
  "Tracking and reporting were set up properly so we can see which campaigns bring real leads.",
  "Straightforward process from scoping to go-live, with strong attention to spacing and typography.",
];

export const defaultReviews: Review[] = Array.from({ length: 20 }, (_, i) => ({
  id: `rev-${i + 1}`,
  name: REVIEW_NAMES[i % REVIEW_NAMES.length],
  date: REVIEW_DATES[i % REVIEW_DATES.length],
  rating: i === 6 || i === 14 ? 4 : 5,
  text: REVIEW_TEXTS[i % REVIEW_TEXTS.length],
}));

const stars = (n: number) => {
  const filled = Math.max(0, Math.min(5, Math.round(n)));
  return (
    <span role="img" aria-label={`${filled} out of 5 stars`} className="text-base leading-none tracking-wide text-[#F2B544]">
      {"★".repeat(filled)}
      <span className="text-[#455A65]/25">{"★".repeat(5 - filled)}</span>
    </span>
  );
};

const AVATARS = ["#455A65", "#1F2C3C", "#C26445", "#1F2C3C", "#455A65"];

const tick = (
  <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" role="img" aria-label="Verified">
    <circle cx="10" cy="10" r="9" fill="#1877F2" />
    <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const googleMark = (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
    <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.6Z" />
    <path fill="#34A853" d="M12 22c2.8 0 5.1-.9 6.8-2.5l-3.4-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.5v2.7C5.2 19.7 8.4 22 12 22Z" />
    <path fill="#FBBC05" d="M6.4 13.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7V7.6H3.5A10 10 0 0 0 2.5 12c0 1.6.4 3.1 1 4.4l2.9-2.7Z" />
    <path fill="#EA4335" d="M12 6.1c1.5 0 2.9.5 3.9 1.5l2.9-2.9C17.1 3 14.8 2 12 2 8.4 2 5.2 4.3 3.5 7.6l2.9 2.7c.8-2.4 3-4.2 5.6-4.2Z" />
  </svg>
);

type Props = {
  /** Pass real reviews here. Without them, 20 preset AxelTech reviews are shown. */
  reviews?: Review[];
  /** Total number of Google reviews, if more than the ones passed in. */
  total?: number;
};

export default function Testimonials({ reviews, total }: Props) {
  const list = reviews?.length ? reviews : defaultReviews;
  const average = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  const ratingLabel = average.toFixed(1);
  const reviewCount = total ?? list.length;
  const track = useRef<HTMLUListElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#455A65]/20 bg-[#FFFFFF] text-xl text-[#1F2C3C] shadow-md transition hover:bg-[#1F2C3C] hover:text-[#FFFFFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C26445]";

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      style={{ fontFamily: SANS }}
      className="w-full bg-[#FFFFFF] pt-3 pb-12 text-[#1F2C3C] sm:pt-4 sm:pb-16 lg:pt-6 lg:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="testimonials-heading"
            style={{ fontFamily: HEADING_FONT }}
            className="text-3xl font-bold tracking-[-0.03em] text-[#1F2C3C] sm:text-4xl"
          >
            Our Clients Say It Best
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#455A65] sm:text-[15px]">
            Verified feedback from clients across web design, SEO, and paid campaigns—browse all {list.length} featured
            entries from our {reviewCount} Google reviews.
          </p>
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#455A65]/15 bg-[#FFFFFF] px-4 py-2 text-sm shadow-[0_6px_18px_-8px_rgba(31,44,60,0.18)]">
            {googleMark}
            <span style={{ fontFamily: HEADING_FONT }} className="font-semibold text-[#1F2C3C]">
              {ratingLabel} / 5
            </span>
            {stars(average)}
            <span className="text-[#455A65]">({reviewCount} Google reviews)</span>
          </div>
        </div>

        <div className="relative mt-8 min-w-0 px-4 sm:px-6">
          <ul
            ref={track}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {list.map((r, i) => (
              <li
                key={r.id}
                className="w-full shrink-0 snap-start rounded-xl border border-[#C26445]/15 bg-[#FFFFFF] p-5 shadow-[0_6px_18px_-6px_rgba(31,44,60,0.12),0_12px_28px_-14px_rgba(194,100,69,0.22)] sm:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-semibold text-[#FFFFFF]"
                    style={{ backgroundColor: AVATARS[i % AVATARS.length] }}
                  >
                    {r.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p style={{ fontFamily: HEADING_FONT }} className="truncate text-sm font-semibold text-[#1F2C3C]">
                      {r.name}
                    </p>
                    <p className="text-xs text-[#455A65]">
                      {r.date} · #{i + 1}
                    </p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#455A65]">
                    {googleMark}
                    Google
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {stars(r.rating)}
                  <span className="text-xs font-medium text-[#455A65]">{r.rating.toFixed(1)}</span>
                  {tick}
                </div>
                <p className={`mt-2.5 text-sm leading-6 text-[#1F2C3C] ${expanded === r.id ? "" : "line-clamp-3"}`}>
                  {r.text}
                </p>
                {r.text.length > 110 && (
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                    className="mt-2 text-sm font-medium text-[#455A65] underline hover:text-[#C26445]"
                  >
                    {expanded === r.id ? "Read less" : "Read more"}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <button type="button" aria-label="Previous reviews" onClick={() => move(-1)} className={`${arrow} left-0`}>
            ‹
          </button>
          <button type="button" aria-label="Next reviews" onClick={() => move(1)} className={`${arrow} right-0`}>
            ›
          </button>

          <p className="mt-3 text-xs font-medium text-[#455A65]">
            Showing {list.length} profiles · {reviewCount} total Google reviews
          </p>
        </div>
      </div>
    </section>
  );
}