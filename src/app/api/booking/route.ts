// Place at: app/api/booking/route.ts
import { NextResponse } from "next/server";

// Your working hours, in Pakistan time (UTC+5, no daylight saving)
const OFFSET = "+05:00";
const DAYS = [1, 2, 3, 4, 5]; // Monday to Friday
const OPEN = 9 * 60; // 9:00am
const CLOSE = 27 * 60; // 3:00am the next night (24 + 3)
const LENGTH = 30; // minutes
const CALENDAR = process.env.GOOGLE_CALENDAR_ID || "primary";
const API = "https://www.googleapis.com/calendar/v3";

async function google(url: string, body: unknown) {
  const auth = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!auth.ok) throw new Error("Google sign-in failed: " + (await auth.text()));
  const { access_token } = await auth.json();

  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Google Calendar error: " + (await res.text()));
  return res.json();
}

async function freeSlots(month: string) {
  const [y, m] = month.split("-").map(Number);
  const all: number[] = [];
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();

  for (let d = 1; d <= last; d++) {
    if (!DAYS.includes(new Date(Date.UTC(y, m - 1, d)).getUTCDay())) continue;
    const midnight = Date.parse(`${month}-${String(d).padStart(2, "0")}T00:00:00${OFFSET}`);
    for (let t = OPEN; t + LENGTH <= CLOSE; t += LENGTH) {
      const start = midnight + t * 60000;
      if (start > Date.now() + 60 * 60000) all.push(start); // at least 1 hour's notice
    }
  }
  if (!all.length) return [];

  const data = await google(`${API}/freeBusy`, {
    timeMin: new Date(all[0]).toISOString(),
    timeMax: new Date(all[all.length - 1] + LENGTH * 60000).toISOString(),
    items: [{ id: CALENDAR }],
  });
  const calendar = data.calendars[CALENDAR];
  if (calendar.errors) throw new Error("Cannot read calendar");

  return all
    .filter((s) => !calendar.busy.some((b: { start: string; end: string }) =>
      s < Date.parse(b.end) && s + LENGTH * 60000 > Date.parse(b.start)))
    .map((s) => new Date(s).toISOString());
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function GET(req: Request) {
  const month = new URL(req.url).searchParams.get("month") || "";
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return fail("Bad month", 400);
  try {
    return NextResponse.json({ slots: await freeSlots(month) });
  } catch (e) {
    console.error(e);
    return fail("Could not load times", 500);
  }
}

export async function POST(req: Request) {
  try {
    const { start, name, email, website } = await req.json();
    if (website) return fail("Rejected", 400); // hidden spam trap
    const time = Date.parse(start);
    if (!time || !String(name || "").trim() || !/^\S+@\S+\.\S+$/.test(email || "")) {
      return fail("Please check your details", 400);
    }

    // Check again that the time is still free
    const month = new Date(time + 5 * 3600000 - OPEN * 60000).toISOString().slice(0, 7);
    if (!(await freeSlots(month)).includes(new Date(time).toISOString())) {
      return fail("That time was just taken. Please pick another.", 409);
    }

    await google(
      `${API}/calendars/${encodeURIComponent(CALENDAR)}/events?conferenceDataVersion=1&sendUpdates=all`,
      {
        summary: `30 min meeting with ${String(name).slice(0, 80)}`,
        start: { dateTime: new Date(time).toISOString() },
        end: { dateTime: new Date(time + LENGTH * 60000).toISOString() },
        attendees: [{ email }],
        conferenceData: {
          createRequest: {
            requestId: crypto.randomUUID(),
            conferenceSolutionKey: { type: "hangoutsMeet" },
          },
        },
      }
    );
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Booking failed. Please try again.", 500);
  }
}