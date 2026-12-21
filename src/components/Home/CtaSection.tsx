import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(105deg,#1F2C3C_0%,#2c3f4b_30%,#455A65_55%,#7a6660_75%,#C26445_100%)]">
      <div className="mx-auto grid max-w-7xl items-end px-5 sm:px-8  md:grid-cols-[1.15fr_1fr] lg:px-24">
        <div className="self-center pt-10 text-center md:py-10 md:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-4xl lg:text-5xl">
            Let’s Get In Touch
            <span className="text-[#F2B544]">.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/85 md:mx-0">
            Your digital products should work for you, not the other way around. Tell us what
            you’re building — we&apos;re happy to help.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/contact" className="flex h-12 w-full items-center justify-center rounded-full px-7 text-sm font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:w-auto bg-[#C26445] hover:bg-[#a9533a]">
              Book a discovery call
            </Link>
            <Link href="/contact" className="flex h-12 w-full items-center justify-center rounded-full px-7 text-sm font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:w-auto border border-white/40 hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </div>

        <div className="relative mt-4 w-full max-w-[300px] md:mt-6 md:max-w-[340px] justify-self-center self-end md:mt-0 md:justify-self-end">
          <Robot />
        </div>
      </div>
    </section>
  );
}

function Limb({ d, w }: { d: string; w: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#6d757f" strokeWidth={w + 4} />
      <path d={d} stroke="#d5d9de" strokeWidth={w} />
      <path d={d} stroke="#fff" strokeWidth={w / 3} opacity=".75" transform="translate(-3 -4)" />
    </g>
  );
}

function Joint({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#3a414b" />
      <circle cx={x} cy={y} r={r * 0.6} fill="#1c222b" stroke="#F2B544" strokeWidth="2.5" />
    </g>
  );
}

function Robot() {
  return (
    <svg viewBox="0 0 473 420" className="block h-auto w-full" role="img" aria-label="Friendly robot gesturing towards the contact buttons">
      <defs>
        <radialGradient id="shell" cx=".35" cy=".25" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#e3e6ea" />
          <stop offset="1" stopColor="#8e969f" />
        </radialGradient>
        <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#323a46" />
          <stop offset="1" stopColor="#07090d" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".35" stopColor="#F2B544" />
          <stop offset="1" stopColor="#F2B544" stopOpacity="0" />
        </radialGradient>
      </defs>


      {/* legs */}
      <Limb d="M255 355 L245 430" w={38} />
      <Limb d="M322 355 L338 430" w={38} />

      {/* hanging arm */}
      <Limb d="M355 208 L385 262" w={30} />
      <Limb d="M388 275 L392 335" w={28} />
      <Limb d="M386 355 L380 380" w={9} />
      <Limb d="M396 356 L396 384" w={9} />
      <Limb d="M404 353 L412 375" w={9} />
      <Joint x={386} y={268} r={16} />
      <ellipse cx="394" cy="348" rx="17" ry="19" fill="url(#shell)" />

      {/* neck, waist, hips */}
      <rect x="265" y="162" width="46" height="30" rx="8" fill="#3a414b" />
      <path d="M248 272 H326 L318 335 H256 Z" fill="#414954" />
      {[288, 302, 316].map((y) => (
        <path key={y} d={`M256 ${y} Q287 ${y + 9} 318 ${y}`} fill="none" stroke="#c9ced4" strokeWidth="6" strokeLinecap="round" />
      ))}
      <path d="M240 326 Q287 312 336 326 L345 362 Q320 376 303 355 H272 Q255 376 230 362 Z" fill="url(#shell)" />

      {/* torso */}
      <path d="M218 195 Q288 168 358 195 Q368 245 328 282 Q288 296 248 282 Q208 245 218 195 Z" fill="url(#shell)" />
      <path d="M232 212 Q250 265 288 275 Q326 265 344 212" fill="none" stroke="#9aa2ab" strokeWidth="2" />
      <circle cx="288" cy="228" r="34" fill="url(#glow)" opacity=".8" />
      <circle cx="288" cy="228" r="17" fill="#F2B544" stroke="#4a515b" strokeWidth="5" />
      <circle cx="283" cy="223" r="5" fill="#fff6d6" />

      {/* phone: arm raised, pointing up */}
      <g className="md:hidden">
        <Limb d="M218 210 L158 240" w={30} />
        <Limb d="M150 236 L132 176" w={28} />
        <Limb d="M122 148 L118 92" w={13} />
        <Limb d="M140 150 L141 134" w={11} />
        <Limb d="M151 158 L154 145" w={10} />
        <Limb d="M115 165 Q98 157 97 141" w={11} />
        <ellipse cx="131" cy="160" rx="21" ry="23" fill="url(#shell)" transform="rotate(-15 131 160)" />
        <Joint x={155} y={241} r={17} />
      </g>

      {/* tablet and desktop: arm towards the buttons */}
      <g className="hidden md:block">
        <Limb d="M218 210 L170 262" w={30} />
        <Limb d="M160 262 L108 236" w={28} />
        <Limb d="M82 224 Q60 214 34 216" w={10} />
        <Limb d="M84 214 Q68 196 44 194" w={10} />
        <Limb d="M84 234 Q65 232 45 238" w={10} />
        <Limb d="M98 214 Q96 196 84 184" w={11} />
        <ellipse cx="93" cy="227" rx="23" ry="17" fill="url(#shell)" transform="rotate(20 93 227)" />
        <Joint x={164} y={267} r={17} />
      </g>
      <Joint x={218} y={208} r={24} />
      <Joint x={356} y={208} r={24} />

      {/* head */}
      <ellipse cx="288" cy="98" rx="86" ry="78" fill="url(#shell)" />
      <rect x="191" y="78" width="24" height="50" rx="12" fill="url(#shell)" />
      <rect x="361" y="78" width="24" height="50" rx="12" fill="url(#shell)" />
      <path d="M197 90 v26 M379 90 v26" stroke="#F2B544" strokeWidth="4" strokeLinecap="round" />
      <rect x="220" y="62" width="136" height="88" rx="40" fill="url(#visor)" stroke="#aab1b9" strokeWidth="4" />
      {[255, 321].map((x) => (
        <g key={x} className="motion-safe:animate-pulse">
          <circle cx={x} cy="100" r="27" fill="url(#glow)" />
          <ellipse cx={x} cy="100" rx="11" ry="14" fill="#F2B544" />
        </g>
      ))}
      <path d="M273 128 Q288 140 303 128" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M240 46 Q280 26 326 40" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}