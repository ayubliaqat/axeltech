"use client";

import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube, FaPinterestP } from "react-icons/fa6";

const platforms = [FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube, FaXTwitter, FaWhatsapp, FaPinterestP];

const services = [
  { name: "Management", text: "We plan, schedule and publish your posts.", icon: "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" },
  { name: "Strategy", text: "Clear goals, audiences and platforms.", icon: "M12 3a9 9 0 109 9M12 8a4 4 0 104 4M12 12l8-8" },
  { name: "Content creation", text: "Posts, reels and graphics in your style.", icon: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" },
  { name: "Advertising", text: "Targeted campaigns with a controlled budget.", icon: "M4 10v4h4l9 5V5l-9 5zM20 9v6" },
  { name: "Community management", text: "Friendly replies to comments and messages.", icon: "M4 5h16v11H9l-5 4z" },
  { name: "Influencer marketing", text: "Creators your audience already trusts.", icon: "M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.500-.8z" },
];

const css = `
.ss{background:#fff;color:var(--navy,#1F2C3C);padding:72px 20px;overflow:hidden}
.ss *{box-sizing:border-box;margin:0}
.ss .wrap{max-width:1160px;margin:auto}
.ss h2{color:#000;font-size:clamp(30px,4vw,46px);font-weight:600;letter-spacing:-.03em;text-align:center;margin-bottom:12px}
.ss .lead{color:var(--slate,#455A65);text-align:center;margin-bottom:40px}
.ss .cols{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:56px;align-items:stretch}
.ss .list{display:grid;grid-auto-rows:1fr;gap:10px}
.ss button{display:flex;gap:14px;align-items:center;text-align:left;font:inherit;color:inherit;cursor:pointer;background:#fff;border:1px solid #eceef0;border-left:4px solid transparent;border-radius:14px;padding:12px 16px;box-shadow:0 14px 28px -20px #1F2C3C66;transition:.3s}
.ss button[aria-pressed=true]{border-left-color:var(--amber,#F2B544);transform:translateX(8px);box-shadow:0 20px 34px -18px #C2644566}
.ss i{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:50%;background:#fdf3e2;color:var(--burnt-orange,#C26445)}
.ss button[aria-pressed=true] i{background:var(--burnt-orange,#C26445);color:#fff}
.ss svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ss b{display:block;font-size:15px;font-weight:600}
.ss small{display:block;font-size:13px;color:var(--slate,#455A65)}
.ss .stage{display:grid;place-items:center;perspective:1200px;border-radius:28px;background:radial-gradient(circle,#fdf3e2,#fff 70%);min-height:440px}
.ss .board{position:relative;width:min(100%,560px);padding:22px;border-radius:24px;background:#fff;transform-style:preserve-3d;transform:rotateY(-11deg) rotateX(6deg);box-shadow:28px 36px 60px -30px #1F2C3C66;transition:transform .5s}
.ss .stage:hover .board{transform:none}
.ss .top{display:flex;gap:10px;align-items:center;font-weight:600;margin-bottom:18px}
.ss .panes{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ss .pane{padding:14px;border-radius:16px;background:#f7f8f9;transform:translateZ(30px)}
.ss .cal{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}
.ss .cal span{aspect-ratio:1;border-radius:7px;background:#fff;transition:background .5s}
.ss .cal .on{background:var(--burnt-orange,#C26445)}.ss .cal .soon{background:var(--amber,#F2B544)}
.ss .bars{display:flex;align-items:flex-end;gap:7px;height:120px;margin-top:10px}
.ss .bars span{flex:1;border-radius:5px;background:var(--slate,#455A65);transition:height .8s}
.ss .float{position:absolute;right:-8px;bottom:-22px;padding:12px 16px;border-radius:14px;background:var(--navy,#1F2C3C);color:#fff;font-size:13px;transform:translateZ(70px);animation:ss-float 3s ease-in-out infinite}
@keyframes ss-float{50%{translate:0 -10px}}
@media(max-width:900px){.ss .cols{grid-template-columns:1fr;gap:32px}.ss .board{transform:none}}
@media(prefers-reduced-motion:reduce){.ss *{animation:none!important;transition:none!important}}
.ss .stage{position:relative;min-height:480px;padding:12px}
.ss .pc{width:min(100%,580px);transform:rotateY(-12deg) rotateX(4deg);transition:transform .5s}
.ss .stage:hover .pc{transform:none}
.ss .screen{padding:16px;border:10px solid var(--navy,#1F2C3C);border-radius:20px;background:#fff;box-shadow:30px 40px 60px -32px #1F2C3C99}
.ss .top em{margin-left:auto;font-size:11px;font-style:normal;color:var(--slate,#455A65)}
.ss .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:10px}
.ss .stats b{font-size:20px}
.ss .panes{gap:10px}.ss .pane{transform:none;padding:12px}
.ss .bars{height:60px}
.ss .chart{width:100%;height:80px}
.ss .chart path{stroke:var(--burnt-orange,#C26445);stroke-width:3;stroke-dasharray:1;animation:ss-draw 1.6s ease}
.ss .neck{width:70px;height:44px;margin:auto;background:linear-gradient(90deg,#c9ced3,#eef0f2,#c9ced3)}
.ss .base{width:200px;height:12px;margin:auto;border-radius:12px 12px 4px 4px;background:#cfd4d9;box-shadow:0 14px 20px -8px #1F2C3C55}
.ss .mobile{position:absolute;right:0;bottom:4px;width:132px;height:262px;padding:8px;border:6px solid var(--navy,#1F2C3C);border-radius:28px;background:#fff;box-shadow:-18px 26px 40px -18px #1F2C3C99;animation:ss-float 4s ease-in-out infinite}
.ss .notch{width:44px;height:11px;margin:0 auto 10px;border-radius:12px;background:var(--navy,#1F2C3C)}
.ss .post{display:grid;place-items:center;height:130px;margin-bottom:8px;border-radius:14px;color:#fff;font-size:42px;background:linear-gradient(140deg,#455A65,#C26445,#F2B544)}
.ss .post span{animation:ss-pop 1s ease}
.ss .note{margin-top:8px;padding:7px;border-radius:10px;background:#fdf3e2;font-size:11px;animation:ss-in .5s ease}
@keyframes ss-draw{from{stroke-dashoffset:1}}
@keyframes ss-pop{40%{transform:scale(1.5)}}
@keyframes ss-in{from{opacity:0;transform:translateY(10px)}}
@media(max-width:900px){.ss .pc{transform:none}}
@media(prefers-reduced-motion:reduce){.ss *{animation:none!important;transition:none!important}}
.ss .cal{grid-template-columns:repeat(7,1fr);gap:3px;font-size:10px;text-align:center}
.ss .cal span{display:grid;place-items:center;background:transparent}
.ss .cal .on{background:var(--burnt-orange,#C26445);color:#fff}
.ss .cal .soon{background:var(--amber,#F2B544)}
.ss .cal .today{background:var(--navy,#1F2C3C);color:#fff;font-weight:700}
.ss .legend{display:flex;gap:8px;margin:6px 0}
.ss .chart{height:auto}
.ss .chart line{stroke:#dde1e5;stroke-width:.5}
.ss .chart polyline{fill:none;stroke:var(--burnt-orange,#C26445);stroke-width:2;transition:.6s}
.ss .chart circle{fill:var(--amber,#F2B544);stroke:none}
.ss .chart text{font-size:6px;fill:var(--slate,#455A65);stroke:none}
.ss .meter{display:grid;grid-template-columns:70px 1fr 30px;gap:6px;align-items:center;margin-top:5px}
.ss .meter u{height:6px;border-radius:6px;background:#e5e8eb;overflow:hidden;text-decoration:none}
.ss .meter s{display:block;height:100%;background:var(--slate,#455A65);text-decoration:none;transition:width .8s}
@media(max-width:600px){.ss .panes{grid-template-columns:1fr}.ss .mobile{display:none}}
.ss .screen{position:relative}
.ss .intro{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:26px;padding:20px;text-align:center;background:#fff;border-radius:10px;transition:opacity .8s,visibility .8s}
.ss .intro.gone{opacity:0;visibility:hidden}
.ss .icons{display:grid;grid-template-columns:repeat(4,56px);gap:16px}
.ss .icons span{display:grid;place-items:center;height:56px;border-radius:18px;font-size:24px;color:#fff;background:var(--navy,#1F2C3C);box-shadow:0 14px 22px -10px #1F2C3C99;animation:ss-in .6s ease both}
.ss .icons span:nth-child(even){background:var(--burnt-orange,#C26445)}
.ss .icons svg{width:1em;height:1em;fill:currentColor;stroke:none}
@media(max-width:600px){.ss .icons{grid-template-columns:repeat(4,40px);gap:10px}.ss .icons span{height:40px;font-size:18px}}
@media(prefers-reduced-motion:reduce){.ss *{animation:none!important;transition:none!important}}
`;

export default function SocialSolutionsSection() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [t, setT] = useState(0);
  // Set in the browser only, so server and client HTML match
  const [now, setNow] = useState<Date | null>(null);

 useEffect(() => {
  const tick = () => setNow(new Date());
  const first = window.setTimeout(tick, 0);
  const id = window.setInterval(tick, 1000);
  return () => {
    window.clearTimeout(first);
    window.clearInterval(id);
  };
}, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setT((n) => n + 1), 1500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % services.length), 2800);
    return () => window.clearInterval(id);
  }, [auto]);

  const [intro, setIntro] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  // Start the intro only once the monitor is on screen
  useEffect(() => {
    let id: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      id = window.setTimeout(() => setIntro(false), 3500);
    }, { threshold: 0.4 });
    if (stageRef.current) observer.observe(stageRef.current);
    return () => { observer.disconnect(); window.clearTimeout(id); };
  }, []);

  const year = now?.getFullYear() ?? 2000;
  const month = now?.getMonth() ?? 0;
  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const points = Array.from({ length: 7 }, (_, i) => 20 + i * 11 + (((t + i) * 13) % 17));
  const line = points.map((v, i) => `${22 + i * 16},${80 - v * 0.7}`).join(" ");

  return (
    <section className="ss">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <h2>Our Social Media Marketing Solutions</h2>
        <p className="lead">Plan, create, publish and grow with one team.</p>
        <div className="cols">
          <div className="list">
            {services.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }}>
                <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg></i>
                <span><b>{s.name}</b><small>{s.text}</small></span>
              </button>
            ))}
          </div>
          <div ref={stageRef} className="stage" aria-hidden="true">
            <div className="pc">
              <div className="screen">
                <div className={intro ? "intro" : "intro gone"}>
                  <div className="icons">
                    {platforms.map((Logo, i) => (
                      <span key={i} style={{ animationDelay: `${i * 0.15}s` }}><Logo /></span>
                    ))}
                  </div>
                  <b>All your social channels, one team</b>
                </div>
                <div className="top">
                  <i><svg viewBox="0 0 24 24"><path d={services[active].icon} /></svg></i>
                  {services[active].name}
                  <em>Demo</em>
                </div>
                <div className="stats">
                  {[["Likes", 240, 7], ["Comments", 58, 2], ["Followers", 910, 3]].map(([label, base, step]) => (
                    <div className="pane" key={label}><small>{label}</small><b>{Number(base) + t * Number(step)}</b></div>
                  ))}
                </div>
                <div className="panes">
                  <div className="pane">
                    <small>Follower growth (demo)</small>
                    <svg className="chart" viewBox="0 0 124 96">
                      {[0, 50, 100].map((v) => (
                        <g key={v}>
                          <line x1="20" x2="120" y1={80 - v * 0.7} y2={80 - v * 0.7} />
                          <text x="0" y={82 - v * 0.7}>{v * 10}</text>
                        </g>
                      ))}
                      <polyline points={line} />
                      {points.map((v, i) => (
                        <g key={i}>
                          <circle cx={22 + i * 16} cy={80 - v * 0.7} r="2" />
                          <text x={18 + i * 16} y="93">W{i + 1}</text>
                        </g>
                      ))}
                    </svg>
                    {[["Reach", 72], ["Engagement", 48], ["Clicks", 31]].map(([label, base]) => {
                      const value = Number(base) + ((t * 3 + Number(base)) % 12);
                      return (
                        <div className="meter" key={label}>
                          <small>{label}</small><u><s style={{ width: `${value}%` }} /></u><small>{value}%</small>
                        </div>
                      );
                    })}
                  </div>
                  <div className="pane">
                    <small>{now ? now.toLocaleDateString("en-US", { month: "long", year: "numeric" }) : "Calendar"}</small>
                    <div className="cal">
                      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <strong key={i}>{d}</strong>)}
                      {Array.from({ length: blanks }, (_, i) => <span key={"b" + i} />)}
                      {now && Array.from({ length: days }, (_, i) => {
                        const day = i + 1;
                        const weekday = (blanks + i) % 7;
                        const type = day === now.getDate() ? "today" : weekday === 1 || weekday === 4 ? "on" : weekday === 6 ? "soon" : "";
                        return <span key={day} className={type}>{day}</span>;
                      })}
                    </div>
                    <div className="legend"><small>🟠 Post</small><small>🟡 Reel</small><small>⚫ Today</small></div>
                    <small>{now?.toLocaleTimeString()}</small>
                  </div>
                </div>
              </div>
              <div className="neck" />
              <div className="base" />
            </div>
            <div className="mobile">
              <div className="notch" />
              <div className="post"><span key={t}>♥</span></div>
              <small>{128 + t * 3} likes</small>
              <div key={t} className="note">{["New comment 💬", "New follower 🎉", "Post shared 🔁"][t % 3]}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}