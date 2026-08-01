import { motion } from "framer-motion";
import type { Driver } from "../types/driver";

interface Props {
  driver: Driver;
  selected: boolean;
}

export default function Driver({
  driver,
  selected,
}: Props) {
  return (
    <motion.div
      layout
      animate={{
        scale: selected ? 1.25 : 1,
      }}
      transition={{
        duration: .25,
      }}
      className="absolute"
      style={{
        left: driver.x,
        top: driver.y,
      }}
    >
      <div
        className={`
        h-10
        w-10
        rounded-full
        flex
        items-center
        justify-center
        text-xl
        shadow-xl
        ${
          selected
            ? "bg-green-500 ring-4 ring-green-300"
            : "bg-blue-500"
        }
        `}
      >
        🚕

      </div>
    </motion.div>
  );
}