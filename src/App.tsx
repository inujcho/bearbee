import { useEffect, useMemo, useState } from "react";
import {
  CalendarPlus,
  Check,
  Copy,
  RotateCcw,
  Stamp,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import couplePhoto from "./assets/couple.jpg";
import { BOOTH_CONFIG, TICKETS, type DateTicket } from "./data/tickets";
import {
  buildDateMessage,
  downloadIcsInvite,
  formatReadableTimestamp,
  loadRedemptions,
  saveRedemptions,
  type RedemptionRecord,
  type TimezoneChoice,
} from "./lib/calendar";
import { EditorialCalendar } from "./components/EditorialCalendar";
import { ValidationStamp } from "./components/ValidationStamp";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

function getInitialTicketId(): string {
  if (typeof window === "undefined") return TICKETS[0].id;
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("ticket");
  if (fromQuery && TICKETS.some((t) => t.id === fromQuery)) {
    return fromQuery;
  }
  const fromHash = window.location.hash.replace(/^#ticket=/, "");
  if (fromHash && TICKETS.some((t) => t.id === fromHash)) {
    return fromHash;
  }
  return TICKETS[0].id;
}

export function App() {
  const [selectedId, setSelectedId] = useState<string>(getInitialTicketId);
  const [redemptions, setRedemptions] = useState<
    Record<string, RedemptionRecord>
  >(() => loadRedemptions());
  const [justStampedId, setJustStampedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [dateError, setDateError] = useState(false);

  const activeTicket: DateTicket = useMemo(
    () => TICKETS.find((t) => t.id === selectedId) ?? TICKETS[0],
    [selectedId]
  );

  const activeRecord = redemptions[activeTicket.id];
  const isRedeemed = Boolean(activeRecord);

  const [proposedDate, setProposedDate] = useState<string>(
    activeRecord?.proposedDate ?? ""
  );
  const [proposedTime, setProposedTime] = useState<string>(
    activeRecord?.proposedTime ?? "19:00"
  );
  const [timezone, setTimezone] = useState<TimezoneChoice>(
    activeRecord?.timezone ?? "EST"
  );
  const [note, setNote] = useState<string>(activeRecord?.note ?? "");

  useEffect(() => {
    setProposedDate(activeRecord?.proposedDate ?? "");
    setProposedTime(activeRecord?.proposedTime ?? "19:00");
    setTimezone(activeRecord?.timezone ?? "EST");
    setNote(activeRecord?.note ?? "");
    setSavedFeedback(false);
    setDateError(false);
  }, [
    activeTicket.id,
    activeRecord?.proposedDate,
    activeRecord?.proposedTime,
    activeRecord?.timezone,
    activeRecord?.note,
  ]);

  const remainingCount = TICKETS.filter((t) => !redemptions[t.id]).length;

  const selectTicket = (id: string) => {
    setSelectedId(id);
    setJustStampedId(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("ticket", id);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleCashIn = () => {
    const nowIso = new Date().toISOString();
    const updated: Record<string, RedemptionRecord> = {
      ...redemptions,
      [activeTicket.id]: {
        ticketId: activeTicket.id,
        redeemedAt: nowIso,
        proposedDate: proposedDate || undefined,
        proposedTime: proposedTime || undefined,
        timezone,
        note: note || undefined,
      },
    };
    setRedemptions(updated);
    saveRedemptions(updated);
    setJustStampedId(activeTicket.id);
  };

  const handleUndoRedemption = () => {
    const updated = { ...redemptions };
    delete updated[activeTicket.id];
    setRedemptions(updated);
    saveRedemptions(updated);
    setJustStampedId(null);
  };

  const handleSaveProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRecord) return;
    const updated: Record<string, RedemptionRecord> = {
      ...redemptions,
      [activeTicket.id]: {
        ...activeRecord,
        proposedDate: proposedDate || undefined,
        proposedTime: proposedTime || undefined,
        timezone,
        note: note.trim() || undefined,
      },
    };
    setRedemptions(updated);
    saveRedemptions(updated);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleCopyMessage = async () => {
    const message = buildDateMessage(
      activeTicket,
      proposedDate,
      proposedTime,
      timezone,
      note
    );
    try {
      await navigator.clipboard.writeText(message);
      setCopiedId(activeTicket.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const handleDownloadCalendar = () => {
    if (!proposedDate) {
      setDateError(true);
      return;
    }
    setDateError(false);
    downloadIcsInvite(activeTicket, proposedDate, proposedTime, timezone, note);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141416] text-[#f5f6f7] paper-grain flex flex-col">
        {/* Intuitive Top Hero: Title & Status on Left, Couple Portrait on Right */}
        <header className="mx-auto w-full max-w-[1060px] px-6 pb-10 pt-10 sm:px-10 sm:pb-14 sm:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_280px] md:gap-16">
            <div className="flex flex-col items-start">
              <h1 className="font-heading text-4xl font-semibold leading-[1.03] tracking-[-0.02em] text-[#f5f6f7] sm:text-6xl">
                {BOOTH_CONFIG.title}
              </h1>

              <div className="mt-5 flex items-center gap-3 font-impact text-xs font-bold uppercase tracking-[0.16em] text-[#a8544e] tabular-nums">
                <span>
                  {remainingCount} of {TICKETS.length} Ready
                </span>
                <span className="h-3 w-[1px] bg-[#f5f6f7]/20" />
                <span className="text-[#f5f6f7]/60">Admit Two</span>
              </div>
            </div>

            <div className="w-full max-w-[260px] md:max-w-none md:justify-self-end">
              <img
                src={couplePhoto}
                alt="Us"
                className="block aspect-square w-full object-cover"
              />
            </div>
          </div>

          {/* Intuitive Ticket Selector Strip right above the Booth Counter */}
          <nav
            aria-label="Ticket Roll"
            className="mt-12 border-t border-[#f5f6f7]/15 pt-6"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {TICKETS.map((ticket) => {
                const record = redemptions[ticket.id];
                const isSelected = ticket.id === activeTicket.id;

                return (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => selectTicket(ticket.id)}
                    className="group relative flex flex-col items-start px-3.5 py-3 text-left transition-colors duration-150"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-roll-marker"
                        transition={{
                          type: "spring",
                          duration: 0.32,
                          bounce: 0.12,
                        }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#a8544e]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-impact text-[10px] font-bold uppercase tracking-[0.14em] tabular-nums ${
                          isSelected ? "text-[#f5f6f7]/85" : "text-[#a8544e]"
                        }`}
                      >
                        {ticket.serial}
                      </span>
                      {record && (
                        <span
                          className={`font-impact text-[9px] font-bold uppercase tracking-[0.12em] ${
                            isSelected
                              ? "text-[#f5f6f7]"
                              : "text-[#f5f6f7]/50"
                          }`}
                        >
                          Used
                        </span>
                      )}
                    </div>

                    <span
                      className={`relative z-10 mt-1.5 font-heading text-lg font-semibold leading-tight ${
                        isSelected
                          ? "text-[#f5f6f7]"
                          : "text-[#f5f6f7]/80 group-hover:text-[#f5f6f7]"
                      }`}
                    >
                      {ticket.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* Center Stage: The Ticket Counter & Separation Animation */}
        <main className="mx-auto w-full max-w-[1060px] flex-1 px-6 pb-24 sm:px-10 sm:pb-32">
          <section id="active-ticket-stub" aria-label="Active Date Ticket">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTicket.id}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="grid grid-cols-1 items-stretch md:grid-cols-[1fr_290px]"
              >
                {/* Left Main Ticket Body */}
                <motion.div
                  animate={{
                    opacity: isRedeemed ? 0.78 : 1,
                    x: isRedeemed ? -4 : 0,
                  }}
                  transition={{ type: "spring", duration: 0.45, bounce: 0.14 }}
                  className="ticket-notched ticket-cardstock p-3 sm:p-4"
                >
                  <div className="flex h-full flex-col justify-between border border-[#a8544e]/55 px-6 py-10 sm:px-10 sm:py-14">
                    <div>
                      <h2 className="font-heading text-4xl font-semibold leading-[1.05] tracking-[-0.015em] text-[#f5f6f7] sm:text-6xl">
                        {activeTicket.title}
                      </h2>
                      <div className="mt-5 font-impact text-xs font-bold uppercase tracking-[0.18em] text-[#a8544e] tabular-nums">
                        {activeTicket.serial} · Admit Two
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Tear-Off Stub — Physically Separates When Cashed In */}
                <motion.div
                  animate={
                    isRedeemed
                      ? { x: 16, y: 6, rotate: 1.6 }
                      : { x: 0, y: 0, rotate: 0 }
                  }
                  transition={{ type: "spring", duration: 0.48, bounce: 0.16 }}
                  className="ticket-notched ticket-cardstock border-t border-dashed border-[#a8544e]/60 p-3 sm:p-4 md:border-l md:border-t-0"
                >
                  <div className="flex h-full flex-col justify-center border border-[#a8544e]/55 bg-[#1c1a1b]/65 px-6 py-9 sm:px-8 sm:py-12">
                    {!isRedeemed ? (
                      <div className="flex flex-col items-start gap-6">
                        <p className="font-heading text-2xl font-medium text-[#f5f6f7]/90">
                          Ready to Cash In
                        </p>

                        <motion.button
                          id="cash-in-ticket-btn"
                          type="button"
                          onClick={handleCashIn}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.12, ease: EASE_OUT }}
                          className="booth-btn-lift inline-flex w-full items-center justify-center gap-2.5 bg-[#a8544e] px-5 py-4 font-impact text-xs font-bold uppercase tracking-[0.14em] text-[#f5f6f7] hover:bg-[#8f433e]"
                        >
                          <Stamp className="h-4 w-4" />
                          Cash In This Ticket
                        </motion.button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-4 text-center">
                        <ValidationStamp
                          timestamp={formatReadableTimestamp(
                            activeRecord.redeemedAt
                          )}
                          justStamped={justStampedId === activeTicket.id}
                        />

                        <button
                          type="button"
                          onClick={handleUndoRedemption}
                          className="inline-flex items-center gap-1.5 font-body text-xs text-[#f5f6f7]/55 transition-colors duration-150 hover:text-[#f5f6f7]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Undo
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Open Appointment Slip (Calendar & EST/PST Time) */}
            <AnimatePresence>
              {isRedeemed && (
                <motion.form
                  key={`slip-${activeTicket.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  onSubmit={handleSaveProposal}
                  className="mt-14 border-t border-[#f5f6f7]/15 pt-12"
                >
                  <h3 className="mb-8 font-heading text-2xl font-semibold text-[#f5f6f7] sm:text-3xl">
                    Pick a Day & Time
                  </h3>

                  <EditorialCalendar
                    selectedDate={proposedDate}
                    onSelectDate={(d) => {
                      setProposedDate(d);
                      setDateError(false);
                    }}
                    selectedTime={proposedTime}
                    onSelectTime={setProposedTime}
                    timezone={timezone}
                    onSelectTimezone={setTimezone}
                  />

                  <div className="mt-10 flex flex-col gap-6">
                    <label className="flex max-w-xl flex-col gap-2">
                      <span className="font-impact text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5f6f7]/60">
                        Note
                      </span>
                      <input
                        type="text"
                        placeholder="Anything you want to add"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="border-b border-[#f5f6f7]/25 bg-transparent px-0 py-2.5 font-body text-base text-[#f5f6f7] placeholder:text-[#f5f6f7]/40 transition-colors duration-150 focus:border-[#a8544e] focus:outline-none"
                      />
                    </label>

                    {dateError && (
                      <p className="font-body text-sm text-[#a8544e]">
                        Select a day on the calendar first to download the
                        invite.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.12, ease: EASE_OUT }}
                        className="inline-flex items-center gap-2 border border-[#f5f6f7]/30 px-5 py-3 font-impact text-xs font-bold uppercase tracking-[0.12em] text-[#f5f6f7] transition-colors duration-150 hover:border-[#f5f6f7]"
                      >
                        {savedFeedback ? "Saved" : "Save"}
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={handleCopyMessage}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.12, ease: EASE_OUT }}
                        className="booth-btn-lift inline-flex items-center gap-2 bg-[#a8544e] px-5 py-3 font-impact text-xs font-bold uppercase tracking-[0.12em] text-[#f5f6f7] hover:bg-[#8f433e]"
                      >
                        {copiedId === activeTicket.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Message
                          </>
                        )}
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={handleDownloadCalendar}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.12, ease: EASE_OUT }}
                        className="inline-flex items-center gap-2 border border-[#f5f6f7]/20 px-5 py-3 font-impact text-xs font-bold uppercase tracking-[0.12em] text-[#f5f6f7] transition-colors duration-150 hover:border-[#a8544e]"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        Add to Calendar (.ics)
                      </motion.button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
