"use client";

import { useEffect, useState, type PointerEvent } from "react";

const icons = {
  reach: "M16 11a4 4 0 10-8 0 4 4 0 008 0zM3 21c1-4 5-6 9-6s8 2 9 6",
  target: "M12 3a9 9 0 109 9M12 8a4 4 0 104 4M12 12l8-8",
  chat: "M4 5h16v11H9l-5 4z",
  cost: "M12 3v18M16 7H10a2.5 2.5 0 000 5h4a2.5 2.5 0 010 5H8",
  chart: "M4 17l5-6 4 3 7-8M15 6h5v5",
  heart: "M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z",
};
type IconName = keyof typeof icons;

const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>
);

const cards: [IconName, string, string, string][] = [
  ["reach", "Get discovered", "Shares carry your name to people who have never heard of you.", "a"],
  ["chat", "Build relationships", "Quick replies answer doubts before a buyer goes elsewhere.", "b"],
  ["heart", "Earn trust", "Active pages and real reviews show you can be relied on.", "f"],
  ["target", "Reach likely buyers", "Ads filter by location, age and interest, so less budget is wasted.", "c"],
  ["cost", "Spend wisely", "Test with a small budget, then back only what brings results.", "d"],
  ["chart", "Decide with data", "Clicks and saves show what customers want, not guesses.", "e"],
];

const events: [IconName, string][] = [
  ["heart", "Sara liked your post"],
  ["chat", "Ali asked about pricing"],
  ["reach", "Hina started following you"],
  ["chart", "Your post is getting saves"],
];

// Lets the glow and the 3D tilt follow the pointer
const track = (e: PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
.ws{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#fff;color:var(--navy,#1F2C3C);padding:64px 20px;overflow:hidden}
.ws *{box-sizing:border-box;margin:0}
.ws header{text-align:center;max-width:760px;margin:0 auto 32px}
.ws h2{font-size:clamp(32px,4.6vw,52px);font-weight:600;letter-spacing:-.035em;line-height:1.12;margin-bottom:18px;color:#000}
.ws p{color:var(--slate,#455A65);font-size:15px;line-height:1.7}
.ws .grid{max-width:1160px;margin:auto;display:grid;gap:16px 32px;align-items:center;grid-template-columns:minmax(0,360px) 360px minmax(0,360px);justify-content:center;grid-template-areas:"a s d" "b s e" "f s c"}
.ws .a{grid-area:a}.ws .b{grid-area:b}.ws .c{grid-area:c}.ws .f{grid-area:f}.ws .d{grid-area:d}.ws .e{grid-area:e}
.ws article{padding:16px 18px;border-radius:18px;border:1px solid #eceef0;background:radial-gradient(220px circle at var(--x,50%) var(--y,-60%),#fdf3e2,#fff 70%);box-shadow:0 30px 60px -34px #1F2C3C55;transition:transform .35s,box-shadow .35s}
.ws article:hover{transform:translateY(-8px);box-shadow:0 40px 70px -30px #C2644550}
.ws i{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;margin-bottom:0;color:#fff;background:linear-gradient(140deg,var(--burnt-orange,#C26445),var(--amber,#F2B544));box-shadow:0 12px 20px -10px var(--burnt-orange,#C26445)}
.ws svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ws article{display:flex;gap:14px;align-items:flex-start}
.ws article i{flex:none}
.ws h3{font-size:15px;font-weight:600;margin-bottom:4px}
.ws article p{font-size:13px;line-height:1.55}
.ws .stage{grid-area:s;position:relative;height:500px;display:grid;place-items:center;perspective:1000px}
.ws .ring{position:absolute;width:350px;height:350px;border-radius:50%;border:1px dashed #f2b54488}
.ws .ring b{position:absolute;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff;color:var(--burnt-orange,#C26445);box-shadow:0 10px 24px -8px #1F2C3C66}
.ws .phone{position:relative;width:240px;height:490px;padding:10px 12px;border:7px solid var(--navy,#1F2C3C);border-radius:44px;background:#fff;box-shadow:0 50px 80px -34px #1F2C3Caa;transform:rotateY(var(--ry,-8deg)) rotateX(var(--rx,3deg));transition:transform .2s}
.ws .island{width:74px;height:20px;border-radius:20px;background:var(--navy,#1F2C3C);margin:0 auto 14px}
.ws .row{display:flex;gap:8px;align-items:center;font-size:12px;font-weight:500}
.ws .av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#F2B544,#C26445)}
.ws .post{display:grid;place-items:center;height:184px;margin:10px 0;border-radius:20px;color:#fff;font-weight:600;background:linear-gradient(140deg,#1F2C3C,#455A65,#C26445,#F2B544);background-size:300% 300%;animation:ws-flow 8s ease infinite}
.ws .liked svg{fill:var(--burnt-orange,#C26445);color:var(--burnt-orange,#C26445)}
.ws .bars{display:flex;align-items:flex-end;gap:6px;height:76px;margin:14px 0 8px;padding:10px;border-radius:16px;background:#f7f8f9}
.ws .bars span{flex:1;border-radius:4px;background:linear-gradient(#C26445,#F2B544);transition:height .8s}
.ws small{font-size:10px;color:var(--slate,#455A65)}
.ws .pop{position:absolute;bottom:24px;left:0;padding:11px 15px;border-radius:16px;background:#fffffff2;box-shadow:0 18px 36px -14px #1F2C3C77;animation:ws-in .6s ease}
.ws .fly{position:absolute;bottom:80px;color:var(--burnt-orange,#C26445);opacity:0;animation:ws-fly 3.3s ease-out infinite}
.ws .fly svg{fill:currentColor}
@keyframes ws-flow{50%{background-position:100% 100%}}
@keyframes ws-in{from{opacity:0;transform:translateY(14px) scale(.94)}}
@keyframes ws-fly{15%{opacity:1}to{opacity:0;transform:translateY(-240px)}}
@media(max-width:1080px){.ws .grid{grid-template-columns:1fr;grid-template-areas:"s" "a" "b" "f" "c" "d" "e"}}
@media(prefers-reduced-motion:reduce){.ws *{animation:none!important;transition:none!important}}
`;

export default function WhySocialMediaSection() {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setT((n) => n + 1), 2000);
    return () => window.clearInterval(id);
  }, []);

  const [icon, note] = events[t % events.length];

  return (
    <section className="ws">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <h2>Your next customer is scrolling right now</h2>
        <p>Social media is where people discover brands and decide whom to trust. Axecel Tech helps you show up, start conversations and turn attention into sales.</p>
      </header>
      <div className="grid">
        {cards.map(([name, title, text, area]) => (
          <article key={title} className={area} onPointerMove={track}>
            <i><Icon name={name} /></i>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
        <div className="stage" onPointerMove={track} aria-hidden="true">
          <div className="ring">
            <b style={{ top: 154, left: -21 }}><Icon name="heart" /></b>
            <b style={{ top: 154, right: -21 }}><Icon name="chat" /></b>
            <b style={{ bottom: -21, left: 154 }}><Icon name="reach" /></b>
          </div>
          <div className="phone">
            <div className="island" />
            <div className="row"><span className="av" />axeceltech</div>
            <div className="post">New launch ✨</div>
            <div className="row liked"><Icon name="heart" />{128 + t * 3} likes</div>
            <div className="bars">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span key={i} style={{ height: `${30 + ((i * 17 + t * 23) % 70)}%` }} />
              ))}
            </div>
            <small>Sample engagement</small>
          </div>
          <div key={t} className="row pop"><Icon name={icon} />{note}</div>
          {[0, 1, 2].map((i) => (
            <span key={i} className="fly" style={{ right: 48 + i * 16, animationDelay: `${i * 1.1}s` }}><Icon name="heart" /></span>
          ))}
        </div>
      </div>
    </section>
  );
}