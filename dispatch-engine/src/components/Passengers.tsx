import { motion } from "framer-motion";
import type { Passenger } from "../types/driver";

interface Props {
  passenger: Passenger;
}

export default function Passenger({
  passenger,
}: Props) {
  return (
    <motion.div
      layout
      className="absolute"
      animate={{
        left: passenger.x,
        top: passenger.y,
      }}
      transition={{
        type: "spring",
      }}
    >
      <div className="text-3xl">
        👤
      </div>
    </motion.div>
  );
}