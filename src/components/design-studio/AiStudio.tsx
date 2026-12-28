'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './DesignStudio.module.css';

const TYPES = ['Business', 'Corporate', 'E-commerce', 'Portfolio', 'Agency', 'SaaS', 'Landing Page', 'Restaurant', 'Real Estate', 'Healthcare', 'Education', 'Blog / Magazine', 'Personal', 'Booking', 'Travel', 'Construction'];
const SELECTS: [string, string, string[]][] = [
  ['type', 'Website type', TYPES],
  ['style', 'Design style', ['Minimal', 'Modern', 'Luxury', 'Corporate', 'Creative', 'Elegant', 'Bold', 'Editorial']],
  ['colors', 'Colors', ['Navy and orange', 'Black and gold', 'Forest green and cream', 'Royal blue and white', 'Plum and coral', 'Charcoal and lime', 'My own colors']],
  ['fonts', 'Fonts', ['Clean sans (Manrope)', 'Classic serif (Playfair Display)', 'Editorial (Fraunces and Inter)', 'Geometric (Poppins)', 'Strong headlines (Archivo)']],
  ['goal', 'Main goal', ['Get enquiries', 'Sell products', 'Take bookings', 'Show our work', 'Publish content']],
];
const DEVICES = [['Desktop', 1200], ['Tablet', 768], ['Mobile', 390]] as const;
const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src data: https:">`;

const clean = (t: string) => t.replace(/^\s*```(?:html)?\s*/i, '').replace(/```\s*$/, '');
const secure = (t: string) => (/<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, (m) => m + CSP) : CSP + t);

const CONTACT_EMAIL = 'hello@example.com'; // Replace with AxelTech's email address
const PRINT_CSS = '<style>@page{size:1200px 1700px;margin:0}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}section{break-inside:avoid}</style>';

export default function AiStudio() {
  const [info, setInfo] = useState<Record<string, string>>({ type: 'Business' });
  const [colors, setColors] = useState<string[]>(['#1F2C3C', '#455A65', '#C26445']);
  const [versions, setVersions] = useState<string[]>([]);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [change, setChange] = useState('');
  const [width, setWidth] = useState<number>(1200);
  const html = versions[versions.length - 1] ?? '';
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 800, h: 700 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);
  // Keeps the visitor's work if the page reloads.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem('axel-studio') ?? 'null');
        if (saved) { setInfo(saved.info); setColors(saved.colors); setVersions(saved.versions); }
      } catch {
        // Saved data is unavailable, so start fresh.
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem('axel-studio', JSON.stringify({ info, colors, versions: versions.slice(-3) })); } catch {}
  }, [ready, info, colors, versions]);

  const brief = [
    `Business name: ${info.name || 'invent a fitting placeholder'}`,
    ...SELECTS.map(([k, label]) => `${label}: ${k === 'colors' && info[k] === 'My own colors' ? colors.join(', ') : info[k] || 'you decide'}`),
    `About the business and special requests: ${info.about || 'not given'}`,
  ].join('\n');

  async function run(extra: { previous?: string; change?: string } = {}) {
    setBusy(true); setStatus('Studying your brief…');
    try {
      const res = await fetch('/api/design', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ brief, ...extra }) });
      if (!res.ok || !res.body) throw new Error(res.status < 500 ? await res.text() : 'The design service is unavailable.');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = '', last = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        if (Date.now() - last > 1200) {
          last = Date.now();
          const n = text.match(/<section/gi)?.length ?? 0;
          setStatus(n ? `Designing section ${n}…` : 'Creating the visual direction…');
        }
      }
      if (!/<\/html>/i.test(text)) throw new Error('The design came back incomplete. Please generate again.');
      setVersions((v) => [...v, clean(text)]);
      setChange(''); setStatus('Your concept is ready.');
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  function savePdf() {
    document.getElementById('axel-print')?.remove();
    const frame = document.createElement('iframe');
    frame.id = 'axel-print';
    frame.setAttribute('sandbox', 'allow-same-origin allow-modals'); // no scripts
    frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1200px;height:1700px;border:0';
    frame.onload = async () => {
      await frame.contentDocument?.fonts.ready;
      frame.contentWindow?.print();
    };
    frame.srcdoc = secure(html) + PRINT_CSS;
    document.body.appendChild(frame);
  }
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website design request')}&body=${encodeURIComponent(`I like this design. My PDF is attached.\n\n${brief}`.slice(0, 1500))}`;

  const scale = Math.min(1, box.w / width);
  return (
    <div className={styles.root}>
      <div className="wrap">
        <header><small>AXELTECH DESIGN STUDIO</small><h1>Your Vision. Designed by AxelTech.</h1><p>Pick a few options and let AxelTech design your homepage.</p></header>
        <div className="studio">
          <section className="panel" aria-label="Your brief">
            <label>Business name<input maxLength={60} value={info.name ?? ''} onChange={(e) => setInfo({ ...info, name: e.target.value })} /></label>
            {SELECTS.map(([k, label, options]) => (
              <label key={k}>{label}
                <select value={info[k] ?? ''} onChange={(e) => setInfo({ ...info, [k]: e.target.value })}>
                  {k !== 'type' && <option value="">AxelTech’s choice</option>}
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            {info.colors === 'My own colors' && <div className="colors">{colors.map((c, i) => <input key={i} type="color" aria-label={['Primary', 'Secondary', 'Accent'][i]} value={c.toLowerCase()} onChange={(e) => setColors(colors.map((x, j) => (j === i ? e.target.value : x)))} />)}</div>}
            <label>Anything special? (optional)<textarea rows={1} maxLength={1500} placeholder="e.g. family bakery in Lahore, show our cakes" value={info.about ?? ''} onChange={(e) => setInfo({ ...info, about: e.target.value })} /></label>
            <button type="button" className="primary full" disabled={busy} onClick={() => run()}>{busy ? 'Designing…' : 'Generate with AxelTech'}</button>
          </section>
          <section className="work" aria-label="Preview">
            <div className="tools">
              <div className="seg">{DEVICES.map(([t, w]) => <button type="button" key={t} aria-pressed={width === w} onClick={() => setWidth(w)}>{t}</button>)}</div>
              <button type="button" disabled={busy || !html} onClick={() => run({ change: 'Take a clearly different design direction.' })}>New direction</button>
              <button type="button" disabled={busy || versions.length < 2} onClick={() => setVersions(versions.slice(0, -1))}>Undo</button>
              <button type="button" disabled={!html || busy} onClick={savePdf}>Save as PDF</button>
            </div>
            <p className="note" role="status">{status || 'Your homepage will appear here.'}</p>
            <div className="stage" ref={stage}>
              {html && <iframe title="AxelTech homepage concept" sandbox="" srcDoc={secure(html)} style={{ top: 0, left: (box.w - width * scale) / 2, width, height: box.h / scale, transform: `scale(${scale})` }} />}
              {busy && <div className="load"><progress /><p>{status}</p></div>}
            </div>
            {html && (
              <div style={{ padding: 12 }}>
                <label>Ask AxelTech for a change<textarea placeholder="Make the hero darker and add a pricing table" value={change} onChange={(e) => setChange(e.target.value)} /></label>
                <button type="button" className="primary full" disabled={busy || !change.trim()} onClick={() => run({ previous: html, change })}>Apply change</button>
              </div>
            )}
            <p className="note">This is an AxelTech visual concept, not a working website.</p>
          </section>
        </div>
        {html && (
          <section className="build">
            <h2>Love This Design? Let’s Build It.</h2>
            <p>Save your design as a PDF, then attach it to the email that opens.</p>
            <button type="button" className="primary full" onClick={savePdf}>1. Save design as PDF</button>
            <p><a href={mail}>2. Email the PDF to AxelTech</a></p>
          </section>
        )}
      </div>
    </div>
  );
}