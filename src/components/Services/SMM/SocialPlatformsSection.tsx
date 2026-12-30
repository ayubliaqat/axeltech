"use client";

import { useEffect, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube, FaPinterestP, FaCheck, FaHeart, FaCommentDots, FaShare, FaArrowPointer, FaMeta } from "react-icons/fa6";

// [icon, name, description, colour]
const platforms = [
  [FaFacebookF, "Facebook", "Local reach, groups and targeted ads.", "n"],
  [FaInstagram, "Instagram", "Photos and reels that show your brand.", "o"],
  [FaTiktok, "TikTok", "Short videos that can travel fast.", "s"],
  [FaLinkedinIn, "LinkedIn", "Reach professionals and B2B buyers.", "s"],
  [FaYoutube, "YouTube", "Longer videos that teach and build trust.", "o"],
  [FaPinterestP, "Pinterest", "Ideas people save and return to.", "a"],
] as const;

const sites = [
  { name: "LinkedIn", url: "linkedin.com/feed", Logo: FaLinkedinIn, posts: ["We’re hiring a designer", "5 lessons from our last launch"] },
  { name: "YouTube", url: "youtube.com/@yourbrand", Logo: FaYoutube, posts: ["How we build a campaign", "Behind the scenes, episode 2"] },
  { name: "Pinterest", url: "pinterest.com/yourbrand", Logo: FaPinterestP, posts: ["Packaging ideas", "Autumn colour board"] },
];
const clips = ["Pack an order with us 📦", "3 tips before you post ✨", "Meet the team 👋"];
const feed = ["Weekend offer is live 🎉", "Thank you for 1 year with us", "New arrivals this week", "Customer story: a happy client"];

function Screens() {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setT((n) => n + 1), 1500);
    return () => window.clearInterval(id);
  }, []);

  const current = Math.floor(t / 3) % sites.length;
  const { url, Logo, posts, name } = sites[current];
  const clip = Math.floor(t / 2) % clips.length;

  return (
    <>
      <div className="laptop">
        <div className="lid">
          <div className="tabs">
            {sites.map((site, i) => <span key={site.name} className={i === current ? "open" : ""}><site.Logo />{site.name}</span>)}
          </div>
          <div className="url">🔒 {url}</div>
          <div className="page" key={name}>
            <aside><i className="face" /><b>Your brand</b><em>Home</em><em>Messages</em><em>Analytics</em></aside>
            <main>
              {posts.map((post) => (
                <div className="card" key={post}>
                  <b><Logo /> {post}</b>
                  <div className="media" />
                  <em>♡ {40 + t * 2}　💬 {8 + (t % 9)}　↗ Share</em>
                </div>
              ))}
            </main>
          </div>
          <FaArrowPointer className="cursor" style={{ left: `${10 + ((current + 1) % 3) * 22}%`, top: t % 3 === 2 ? "7%" : "60%" }} />
        </div>
        <div className="base" />
      </div>
      <div className="tablet">
        <div className="bar"><FaMeta /> Meta feed</div>
        <div className="scroll" style={{ translate: `0 -${(t % 3) * 30}%` }}>
          {feed.map((post, i) => (
            <div className="card" key={post}>
              <b><i className="face" /> Your brand</b>
              <span>{post}</span>
              <div className="media" />
              <em>👍 {120 + i * 31 + t}　💬 {12 + i}</em>
            </div>
          ))}
        </div>
      </div>
      <div className="phone">
        <div className="clip" key={clip}>
          <strong>For you</strong>
          <span className="subject">{["📦", "💡", "🙌"][clip]}</span>
          <div className="actions">
            <FaHeart /><small>{900 + t * 7}</small><FaCommentDots /><small>{64 + t}</small><FaShare /><small>Share</small>
          </div>
          <div className="caption"><b>@yourbrand <FaTiktok /></b>{clips[clip]}</div>
          <u />
        </div>
      </div>
    </>
  );
}

const css = `
.sp{background:#fff;color:#1F2C3C;padding:72px 20px;text-align:center;overflow:hidden}
.sp *{box-sizing:border-box;margin:0}
.sp h2{color:#000;font-size:clamp(30px,4vw,46px);font-weight:600;letter-spacing:-.03em;margin-bottom:12px}
.sp p{color:#455A65;max-width:640px;margin:0 auto 32px;line-height:1.7}
.sp .scene{position:relative;max-width:960px;margin:auto;aspect-ratio:4/3}
.sp .scene>*{position:absolute}
.sp .laptop{left:14%;top:21%;width:72%}
.sp .lid{aspect-ratio:16/10;border:10px solid #1F2C3C;border-radius:18px 18px 4px 4px;background:#fff;display:flex;align-items:flex-end;gap:5%;padding:8% 7%;box-shadow:0 30px 50px -26px #1F2C3C99}
.sp .lid span,.sp .tablet span{flex:1;border-radius:6px 6px 2px 2px;background:linear-gradient(#F2B544,#C26445);transform-origin:bottom;animation:sp-grow 3s ease-in-out infinite alternate}
.sp .base{width:114%;margin-left:-7%;height:16px;border-radius:2px 2px 16px 16px;background:linear-gradient(#455A65,#1F2C3C)}
.sp .tablet{left:2%;bottom:8%;width:25%;aspect-ratio:3/4;border:7px solid #1F2C3C;border-radius:18px;background:#fff;display:flex;align-items:flex-end;gap:6%;padding:14% 9%;box-shadow:0 24px 36px -20px #1F2C3C;z-index:2;transform:rotate(-5deg)}
.sp .phone{right:8%;bottom:6%;width:16%;aspect-ratio:9/18;border:5px solid #1F2C3C;border-radius:20px;background:linear-gradient(150deg,#455A65,#C26445,#F2B544);display:grid;place-items:center;color:#fff;font-size:clamp(14px,3vw,30px);box-shadow:0 24px 36px -18px #1F2C3C;z-index:3}
.sp .layout{max-width:1180px;margin:auto;display:grid;grid-template-columns:270px minmax(0,1fr) 270px;grid-template-areas:"l s r";gap:28px;align-items:center}
.sp .left{grid-area:l}.sp .right{grid-area:r}.sp .layout .scene{grid-area:s;width:100%}
.sp .col{display:grid;gap:16px;text-align:left}
.sp article{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-content:center;align-items:center;min-height:82px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #eceef0;box-shadow:0 18px 34px -22px #1F2C3C88;transition:transform .3s}
.sp article:hover{transform:translateY(-4px)}
.sp article>div:last-child{display:contents}
.sp article small{grid-column:1/-1}
.sp h3{font-size:15px;font-weight:600}
.sp small{display:block;font-size:12.5px;line-height:1.45;color:#455A65}
.sp .icon{flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:11px;color:#fff;font-size:17px;box-shadow:inset 0 -4px 0 #0002,0 10px 16px -8px #1F2C3C99;animation:sp-float 4s ease-in-out infinite}
.sp .o{background:#C26445}.sp .n{background:#1F2C3C}.sp .s{background:#455A65}.sp .a{background:#F2B544;color:#1F2C3C}
.sp .target{left:28%;bottom:0;width:15%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle,#C26445 0 12%,#fff 12% 24%);box-shadow:0 18px 26px -12px #1F2C3C99;z-index:3}
.sp .arrow{left:35.5%;bottom:11%;width:13%;height:6px;border-radius:6px;background:#1F2C3C;transform-origin:left;transform:rotate(-35deg);z-index:4}
.sp .arrow::after{content:"";position:absolute;right:-2px;top:-6px;border:9px solid transparent;border-left-color:#F2B544;border-right:0}
.sp .list{right:0;top:0;width:22%;padding:2.5%;border-radius:16px;background:#fff;border:1px solid #eceef0;box-shadow:0 24px 36px -18px #1F2C3C88;display:grid;gap:10px;z-index:3}
.sp .list div{display:flex;gap:8px;align-items:center;color:#C26445;font-size:clamp(9px,1.6vw,15px)}
.sp .list u{flex:1;height:7px;border-radius:7px;background:#e5e8eb;text-decoration:none}
.sp .floor{left:5%;right:5%;bottom:0;height:12%;border-radius:50%;background:radial-gradient(#F2B54455,#fff0 70%)}
@keyframes sp-float{50%{translate:0 -4px}}
@media(max-width:1000px){.sp .layout{grid-template-columns:1fr 1fr;grid-template-areas:"s s" "l r";gap:16px}}
@media(max-width:560px){.sp .layout{grid-template-columns:1fr;grid-template-areas:"s" "l" "r"}}
@keyframes sp-grow{from{transform:scaleY(.65)}}
@media(max-width:600px){.sp .scene{aspect-ratio:4/3}.sp .lid,.sp .tablet{border-width:4px}.sp .phone{border-width:3px;border-radius:10px}}
@media(prefers-reduced-motion:reduce){.sp *{animation:none!important}}
.sp .lid{position:relative;display:block;padding:0;overflow:hidden;container-type:inline-size;text-align:left;border-width:8px;border-radius:16px 16px 2px 2px;background:#f3f4f6}
.sp .lid span{flex:none;animation:none;background:none;border-radius:0}
.sp .tabs{display:flex;gap:.3em;padding:.5em .5em 0;background:#dfe3e7}
.sp .lid .tabs span{display:flex;gap:.4em;align-items:center;padding:.4em .9em;border-radius:.7em .7em 0 0}
.sp .lid .tabs .open{background:#fff;font-weight:600}
.sp .url{padding:.35em 1em;background:#fff;border-bottom:1px solid #e3e6e9;color:#455A65;font-size:.85em}
.sp .page{display:grid;grid-template-columns:24% 1fr;gap:1em;padding:.8em;animation:sp-in .5s ease}
.sp aside,.sp main{display:flex;flex-direction:column;gap:.6em;min-width:0}
.sp aside{align-self:start;background:#fff;padding:.8em;border-radius:.8em}
.sp em{font-style:normal;color:#455A65;font-size:.85em}
.sp .card{display:flex;flex-direction:column;gap:.4em;padding:.7em;border-radius:.8em;background:#fff;border:1px solid #e8eaed}
.sp .face{display:inline-block;flex:none;width:1.8em;height:1.8em;border-radius:50%;background:linear-gradient(135deg,#F2B544,#C26445)}
.sp .media{height:7em;border-radius:.5em;background:radial-gradient(circle at 75% 30%,#F2B544 0 9%,#0000 10%),linear-gradient(165deg,#0000 55%,#455A65 56%),linear-gradient(195deg,#0000 65%,#1F2C3C 66%),#e9b9a5}
.sp .cursor{position:absolute;color:#1F2C3C;font-size:1.4em;filter:drop-shadow(0 1px 0 #fff);transition:left 1s,top 1s}
.sp .base{position:relative;height:18px;background:linear-gradient(#e8eaed,#9aa4ad)}
.sp .base::after{content:"";position:absolute;top:0;left:42%;width:16%;height:6px;border-radius:0 0 8px 8px;background:#7d8892}
.sp .tablet{display:block;padding:0;overflow:hidden;container-type:inline-size;text-align:left;background:#f3f4f6}
.sp .bar{position:relative;z-index:1;display:flex;gap:.5em;align-items:center;padding:.6em .8em;background:#fff;font-weight:700}
.sp .tablet .scroll{display:grid;gap:.6em;padding:.6em;transition:translate 1s}
.sp .tablet span{flex:none;animation:none;background:none}
.sp .phone{display:block;overflow:hidden;container-type:inline-size;background:#1F2C3C;border-width:4px}
.sp .clip{position:relative;height:100%;background:linear-gradient(170deg,#455A65,#C26445 60%,#1F2C3C);animation:sp-swipe .6s ease}
.sp .clip strong{position:absolute;top:1em;left:0;right:0;text-align:center}
.sp .subject{position:absolute;top:28%;left:0;right:0;text-align:center;font-size:4em;animation:sp-float 1.5s ease-in-out infinite}
.sp .actions{position:absolute;right:.5em;bottom:6em;display:flex;flex-direction:column;align-items:center;gap:.25em;font-size:1.1em}
.sp .actions small{color:#fff;font-size:.65em}
.sp .caption{position:absolute;left:.7em;right:2.6em;bottom:1.2em;text-align:left;display:flex;flex-direction:column}
.sp .clip u{position:absolute;left:0;bottom:0;height:3px;background:#fff;animation:sp-play 3s linear forwards}
/* cqw must sit on the children so it measures the device, not the browser window */
.sp .lid>.tabs,.sp .lid>.page{font-size:2.7cqw}
.sp .lid>.url{font-size:2.3cqw}
.sp .lid>.cursor{font-size:3.8cqw}
.sp .tablet>*{font-size:6.5cqw}
.sp .phone>.clip{width:100%;height:100%;font-size:9cqw}
.sp .clip strong{white-space:nowrap}
.sp .clip .caption{right:3em;font-size:.9em;line-height:1.35}
/* 3D: angled devices with solid edges and depth shadows */
.sp .scene{perspective:1100px;transform-style:preserve-3d}
.sp .laptop{transform-style:preserve-3d;transform:rotateX(4deg) rotateY(-10deg);transition:transform .6s}
.sp .lid{box-shadow:4px 0 0 #455A65,8px 2px 0 #1F2C3C,28px 34px 50px -24px #1F2C3Caa}
.sp .laptop .base{height:clamp(30px,5vw,54px);width:118%;margin-left:-9%;transform-origin:top;transform:perspective(400px) rotateX(48deg);border-radius:4px 4px 16px 16px;background:repeating-linear-gradient(90deg,#0000 0 4%,#1F2C3Ccc 4% 7.5%) center 22%/80% 16% no-repeat,repeating-linear-gradient(90deg,#0000 0 4%,#1F2C3Ccc 4% 7.5%) center 46%/80% 16% no-repeat,linear-gradient(#eef0f2,#aeb6bd);box-shadow:0 8px 0 #6f7b85,0 30px 34px -10px #1F2C3C88}
.sp .laptop .base::after{top:64%;left:38%;width:24%;height:28%;border-radius:5px;background:#d5dade;border:1px solid #9aa4ad}
.sp .tablet{transform:rotateY(26deg) rotateX(4deg) rotate(-3deg);box-shadow:-5px 2px 0 #455A65,-10px 4px 0 #1F2C3C,-22px 30px 40px -18px #1F2C3Caa;transition:transform .6s}
.sp .phone{transform:rotateY(-26deg) rotateX(5deg) rotate(3deg);box-shadow:5px 2px 0 #455A65,10px 4px 0 #1F2C3C,24px 30px 40px -18px #1F2C3Caa;transition:transform .6s}
.sp .target{transform:rotateY(28deg)}
.sp .list{transform:rotateY(-22deg) rotateX(6deg);box-shadow:6px 6px 0 #dfe3e7,20px 28px 34px -18px #1F2C3C88}
.sp .laptop:hover,.sp .tablet:hover,.sp .phone:hover{transform:none}
/* No overlap: laptop on top, tablet and phone in their own row below */
.sp .layout .scene{aspect-ratio:11/12}
.sp .laptop{left:10%;right:auto;top:2%;width:80%}
.sp .laptop .base{width:112%;margin-left:-6%}
.sp .tablet{left:17%;right:auto;bottom:3%;width:32%}
.sp .phone{left:58%;right:auto;bottom:3%;width:20%}
.sp .target{left:0;bottom:3%;width:11%}
.sp .arrow{left:5.5%;bottom:8%;width:8%}
.sp .list{left:auto;right:0;top:auto;bottom:4%;width:17%}
.sp .floor{bottom:0;height:6%}
/* Compact row of devices so the section fits one screen */
.sp{padding-top:40px;padding-bottom:40px}
.sp .layout .scene{aspect-ratio:16/10}
.sp .laptop{left:22%;top:8%;width:56%}
.sp .laptop .base{width:108%;margin-left:-4%;height:clamp(22px,3vw,36px)}
.sp .tablet{left:0;bottom:20%;width:19%}
.sp .phone{left:auto;right:1%;bottom:20%;width:15%}
.sp .target{left:7%;bottom:2%;width:10%}
.sp .arrow{left:12%;bottom:8%;width:7%}
.sp .list{right:6%;bottom:0;width:16%;gap:6px}
/* Cards curve around the devices */
@media(min-width:1001px){.sp .layout{max-width:1240px;padding:0 36px;grid-template-columns:250px minmax(0,1fr) 250px}.sp .col{gap:34px}.sp .left article{translate:36px 0}.sp .left article:nth-child(2){translate:-28px 0}.sp .right article{translate:-36px 0}.sp .right article:nth-child(2){translate:28px 0}}
@keyframes sp-in{from{opacity:0;transform:translateY(8px)}}
@keyframes sp-swipe{from{transform:translateY(100%)}}
@keyframes sp-play{from{width:0}to{width:100%}}
@media(prefers-reduced-motion:reduce){.sp *{animation:none!important;transition:none!important}}
`;

export default function SocialPlatformsSection() {
  return (
    <section className="sp">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h2>Social Media Platforms for Business</h2>
      <p>Each platform has its own audience and style. We help you choose the right ones for your customers and goals, so your time and budget go where they count.</p>
      <div className="layout">
      {[platforms.slice(0, 3), platforms.slice(3)].map((group, side) => (
        <div key={side} className={side ? "col right" : "col left"}>
          {group.map(([Logo, name, text, colour]) => (
            <article key={name}>
              <div className={`icon ${colour}`}><Logo aria-hidden="true" /></div>
              <div><h3>{name}</h3><small>{text}</small></div>
            </article>
          ))}
        </div>
      ))}
      <div className="scene" aria-hidden="true">
        <div className="floor" />
        <Screens />
        <div className="target" />
        <div className="arrow" />
        <div className="list" aria-hidden="true">
          {[1, 2, 3].map((i) => <div key={i}><FaCheck /><u /></div>)}
        </div>
      </div>
      </div>
    </section>
  );
}