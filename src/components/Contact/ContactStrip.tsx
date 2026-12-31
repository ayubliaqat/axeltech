"use client";

import { useState } from "react";

type ContactItem = {
  id: "phone" | "email" | "address";
  label: string;
  value: string;
  href?: string;
  accent: string;
};

type ContactStripProps = {
  phone?: string;
  email?: string;
  address?: string;
  className?: string;
};

function PhoneIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function StripItem({ item }: { item: ContactItem }) {
  const [hovered, setHovered] = useState(false);

  const icon =
    item.id === "phone" ? (
      <PhoneIcon color={item.accent} />
    ) : item.id === "email" ? (
      <MailIcon color={item.accent} />
    ) : (
      <MapPinIcon color={item.accent} />
    );

  const content = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="strip-item-3d flex items-center gap-4 px-5 py-4 transition-all duration-300 sm:px-6 sm:py-5"
      style={{
        transform: hovered ? "translate3d(0, -3px, 16px)" : "translate3d(0, 0, 0)",
        transformStyle: "preserve-3d",
      }}
    >
      <span
        aria-hidden="true"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-secondary transition-transform duration-300"
        style={{
          transform: hovered ? "scale(1.06)" : "scale(1)",
        }}
      >
        {icon}
      </span>

      <div className="min-w-0">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
          {item.label}
        </p>
        <p className="mt-0.5 break-words font-sans text-sm font-semibold leading-snug text-navy sm:text-[15px]">
          {item.value}
        </p>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        className="block w-full transition-colors hover:bg-surface-secondary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-burnt-orange"
      >
        {content}
      </a>
    );
  }

  return <div className="w-full">{content}</div>;
}

export default function ContactStrip({
  phone = "+923045270495",
  email = "mayub7540@gmail.com",
  address = "Chungi No. 8, Office No.7, Near Kutchery Chowk, Multan",
  className = "",
}: ContactStripProps) {
  const items: ContactItem[] = [
    {
      id: "phone",
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/[^+\d]/g, "")}`,
      accent: "var(--burnt-orange)",
    },
    {
      id: "email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      accent: "var(--amber)",
    },
    {
      id: "address",
      label: "Address",
      value: address,
      accent: "var(--navy)",
    },
  ];

  return (
    <section
      aria-label="Contact information"
      className={`w-full bg-background py-6 font-sans sm:py-8 ${className}`}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .strip-item-3d {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div
        style={{ perspective: "1000px" }}
        className="mx-auto w-full max-w-6xl px-0 sm:px-6 lg:px-8"
      >
        <div className="grid w-full divide-y divide-border overflow-hidden border-y border-border bg-white shadow-[0_10px_28px_rgba(31,44,60,0.06)] sm:rounded-2xl sm:border md:grid-cols-3 md:divide-x md:divide-y-0">
          {items.map((item) => (
            <StripItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}