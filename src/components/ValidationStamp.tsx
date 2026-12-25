import { motion } from "motion/react";

interface ValidationStampProps {
  timestamp: string;
  justStamped: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function ValidationStamp({
  timestamp,
  justStamped,
}: ValidationStampProps) {
  return (
    <motion.div
      initial={
        justStamped
          ? { scale: 1.06, opacity: 0 }
          : { scale: 1, opacity: 1 }
      }
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
      className="inline-flex flex-col items-center border border-[#a8544e]/75 bg-[#141416]/70 px-7 py-5 text-center"
      aria-label={`Cashed in on ${timestamp}`}
    >
      <div className="font-heading text-2xl font-medium italic leading-none text-[#f5f6f7]">
        Cashed In
      </div>

      <span className="my-2.5 h-[1px] w-14 bg-[#a8544e]/55" />

      <div className="font-body text-[11px] tracking-wide text-[#f5f6f7]/75 tabular-nums">
        {timestamp}
      </div>
    </motion.div>
  );
}
