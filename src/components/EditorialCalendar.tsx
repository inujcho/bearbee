import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  convertTimeBetweenZones,
  format12Hour,
  type TimezoneChoice,
} from "../lib/calendar";

interface EditorialCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (isoDate: string) => void;
  selectedTime: string;
  onSelectTime: (time: string) => void;
  timezone: TimezoneChoice;
  onSelectTimezone: (tz: TimezoneChoice) => void;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const TIME_SLOTS = ["11:00", "14:00", "17:00", "19:00", "20:30", "22:00"];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function EditorialCalendar({
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
  timezone,
  onSelectTimezone,
}: EditorialCalendarProps) {
  const initialRef = useMemo(() => {
    if (selectedDate) {
      const [y, m] = selectedDate.split("-").map(Number);
      if (y && m) return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [selectedDate]);

  const [viewYear, setViewYear] = useState(initialRef.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialRef.getMonth());

  const todayIso = useMemo(() => {
    const now = new Date();
    return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const monthLabel = useMemo(() => {
    return new Date(viewYear, viewMonth, 1).toLocaleString(undefined, {
      month: "long",
      year: "numeric",
    });
  }, [viewYear, viewMonth]);

  const days = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number; iso: string } | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, iso: toIsoDate(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const pairedTime = useMemo(
    () => convertTimeBetweenZones(selectedTime, timezone),
    [selectedTime, timezone]
  );

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_280px] md:gap-16">
      {/* Open Month Grid */}
      <div>
        <div className="flex items-center justify-between border-b border-[#f5f6f7]/15 pb-3">
          <span className="font-heading text-2xl font-medium text-[#f5f6f7]">
            {monthLabel}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#f5f6f7]/70 transition-colors hover:bg-[#a8544e] hover:text-[#f5f6f7]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#f5f6f7]/70 transition-colors hover:bg-[#a8544e] hover:text-[#f5f6f7]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-y-1.5 text-center">
          {WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="pb-2 font-impact text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5f6f7]/50"
            >
              {wd}
            </div>
          ))}

          {days.map((cell, idx) => {
            if (!cell) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }
            const isSelected = cell.iso === selectedDate;
            const isToday = cell.iso === todayIso;
            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() => onSelectDate(cell.iso)}
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-body text-sm tabular-nums transition-colors ${
                  isSelected
                    ? "bg-[#a8544e] font-medium text-[#f5f6f7]"
                    : isToday
                    ? "border border-[#a8544e]/75 text-[#f5f6f7] hover:bg-[#a8544e]/25"
                    : "text-[#f5f6f7]/85 hover:bg-[#2b2b2d]"
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time & EST / PST Toggle */}
      <div className="flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#f5f6f7]/15 pb-3">
            <span className="font-impact text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5f6f7]/65">
              Time
            </span>

            {/* EST / PST Switch */}
            <div
              role="group"
              aria-label="Timezone"
              className="inline-flex items-center gap-3 font-impact text-[11px] font-bold uppercase tracking-[0.14em]"
            >
              {(["EST", "PST"] as TimezoneChoice[]).map((tz) => {
                const active = timezone === tz;
                return (
                  <button
                    key={tz}
                    type="button"
                    onClick={() => onSelectTimezone(tz)}
                    className={`pb-0.5 transition-colors ${
                      active
                        ? "border-b-2 border-[#a8544e] text-[#f5f6f7]"
                        : "text-[#f5f6f7]/45 hover:text-[#f5f6f7]/80"
                    }`}
                  >
                    {tz}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {TIME_SLOTS.map((slot) => {
              const active = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onSelectTime(slot)}
                  className={`border-b py-2.5 text-left font-body text-sm tabular-nums transition-colors ${
                    active
                      ? "border-[#a8544e] text-[#a8544e] font-medium"
                      : "border-[#f5f6f7]/10 text-[#f5f6f7]/80 hover:border-[#f5f6f7]/35 hover:text-[#f5f6f7]"
                  }`}
                >
                  {format12Hour(slot)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#f5f6f7]/15 pt-4">
          <div className="flex items-center justify-between gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-impact text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5f6f7]/55">
                Custom ({timezone})
              </span>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => onSelectTime(e.target.value)}
                className="border-b border-[#f5f6f7]/25 bg-transparent px-0 py-1 font-body text-sm text-[#f5f6f7] tabular-nums focus:border-[#a8544e] focus:outline-none [color-scheme:dark]"
              />
            </label>

            {pairedTime.otherTime && (
              <div className="text-right">
                <div className="font-impact text-[10px] font-bold uppercase tracking-[0.16em] text-[#a8544e]">
                  {pairedTime.otherZone}
                </div>
                <div className="mt-1 font-body text-sm text-[#f5f6f7]/75 tabular-nums">
                  {pairedTime.otherTime}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
