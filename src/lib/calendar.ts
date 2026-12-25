import type { DateTicket } from "../data/tickets";

export type TimezoneChoice = "EST" | "PST";

export interface RedemptionRecord {
  ticketId: string;
  redeemedAt: string; // ISO timestamp
  proposedDate?: string; // YYYY-MM-DD
  proposedTime?: string; // HH:MM
  timezone?: TimezoneChoice;
  note?: string;
}

const STORAGE_KEY = "date_tickets_redemptions_v1";

export function loadRedemptions(): Record<string, RedemptionRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveRedemptions(records: Record<string, RedemptionRecord>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function formatReadableTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function format12Hour(hhmm: string): string {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm.trim());
  if (!match) return hhmm;
  const h = Number(match[1]);
  const m = match[2];
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${suffix}`;
}

export function convertTimeBetweenZones(
  hhmm: string,
  fromZone: TimezoneChoice
): { otherZone: TimezoneChoice; otherTime: string } {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm.trim());
  const otherZone: TimezoneChoice = fromZone === "EST" ? "PST" : "EST";
  if (!match) return { otherZone, otherTime: "" };
  const h = Number(match[1]);
  const m = Number(match[2]);
  const offset = fromZone === "EST" ? -3 : 3;
  const shiftedH = (h + offset + 24) % 24;
  const padded = `${String(shiftedH).padStart(2, "0")}:${String(m).padStart(
    2,
    "0"
  )}`;
  return { otherZone, otherTime: format12Hour(padded) };
}

export function buildDateMessage(
  ticket: DateTicket,
  proposedDate?: string,
  proposedTime?: string,
  timezone: TimezoneChoice = "EST",
  note?: string
): string {
  const parts = [`I just cashed in "${ticket.title}" (${ticket.serial})!`];
  if (proposedDate || proposedTime) {
    const formattedTime = proposedTime ? `${format12Hour(proposedTime)} ${timezone}` : "";
    const { otherZone, otherTime } = proposedTime
      ? convertTimeBetweenZones(proposedTime, timezone)
      : { otherZone: "PST" as TimezoneChoice, otherTime: "" };
    const tzPair = otherTime ? ` (${otherTime} ${otherZone})` : "";
    const when = [proposedDate, formattedTime].filter(Boolean).join(" at ");
    parts.push(`How does ${when}${tzPair} work for you?`);
  } else {
    parts.push("When are you free?");
  }
  if (note && note.trim()) {
    parts.push(`Note: ${note.trim()}`);
  }
  return parts.join(" ");
}

export function downloadIcsInvite(
  ticket: DateTicket,
  proposedDate: string,
  proposedTime: string,
  timezone: TimezoneChoice = "EST",
  note?: string
): void {
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(proposedTime.trim());
  const hours = timeMatch ? Number(timeMatch[1]) : 19;
  const minutes = timeMatch ? Number(timeMatch[2]) : 0;

  const [year, month, day] = proposedDate.split("-").map(Number);
  // Convert EST (UTC-5) or PST (UTC-8) to UTC for universal .ics accuracy
  const utcOffsetHours = timezone === "EST" ? 5 : 8;
  const startUtc = new Date(
    Date.UTC(year, (month || 1) - 1, day || 1, hours + utcOffsetHours, minutes, 0)
  );
  const endUtc = new Date(startUtc.getTime() + 90 * 60 * 1000);

  const pad = (n: number) => String(n).padStart(2, "0");
  const toIcsUtc = (d: Date) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(
      d.getUTCDate()
    )}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;

  const description = note && note.trim() ? note.trim() : ticket.title;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Semester 2 Date Ticketbooth//EN",
    "BEGIN:VEVENT",
    `UID:${ticket.id}-${Date.now()}@date-tickets`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(startUtc)}`,
    `DTEND:${toIcsUtc(endUtc)}`,
    `SUMMARY:${ticket.title}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ticket.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
