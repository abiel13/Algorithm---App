import { AnimatePresence, motion } from "framer-motion";
import type { HistoryState } from "../types/history";
import StackCard from "./StackCard";

interface HistoryStackProps {
  history: HistoryState[];
}

export default function HistoryStack({
  history,
}: HistoryStackProps) {
  const reversed = [...history].reverse();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">
        History Stack
      </h2>

      <motion.div
        layout
        className="space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {reversed.map((snapshot, index) => (
            <StackCard
              key={snapshot.id}
              snapshot={snapshot}
              isTop={index === 0}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}