import { motion } from "framer-motion";
import type { HistoryState } from "../types/history";

interface StackCardProps {
  snapshot: HistoryState;
  isTop: boolean;
}

export default function StackCard({
  snapshot,
  isTop,
}: StackCardProps) {
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        y: -30,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isTop ? 1.03 : 1,
      }}
      exit={{
        opacity: 0,
        y: 30,
        scale: 0.9,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`
        rounded-2xl
        border
        p-5
        shadow-lg
        ${
          isTop
            ? "bg-sky-600 border-sky-400"
            : "bg-slate-800 border-slate-700"
        }
      `}
    >
      <div className="flex justify-between items-center mb-3">
        <span className="font-semibold">
          {isTop ? "TOP OF STACK" : "Snapshot"}
        </span>

        <span className="text-xs opacity-70">
          {snapshot.createdAt.toLocaleTimeString()}
        </span>
      </div>

      <div className="whitespace-pre-wrap break-words min-h-[50px]">
        {snapshot.content || "(empty document)"}
      </div>
    </motion.div>
  );
}