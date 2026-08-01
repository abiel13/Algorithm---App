import { useState } from "react";
import type { Driver, Passenger } from "../types/driver";

export function useDrivers() {
const [drivers] = useState<Driver[]>([
  { id: 1, name: "John", x: 100, y: 120, available: true },
  { id: 2, name: "Sarah", x: 450, y: 80, available: true },
  { id: 3, name: "Mike", x: 240, y: 300, available: true },
  { id: 4, name: "Emma", x: 520, y: 260, available: true },
  { id: 5, name: "Alex", x: 620, y: 420, available: true },
  { id: 6, name: "James", x: 180, y: 480, available: true },
  { id: 7, name: "Grace", x: 350, y: 520, available: true },
  { id: 8, name: "David", x: 700, y: 180, available: true },
  { id: 9, name: "Olivia", x: 80, y: 340, available: true },
  { id: 10, name: "Daniel", x: 560, y: 560, available: true },
]);

  const [passenger, setPassenger] = useState<Passenger>({
    x: 300,
    y: 180,
  });

  return {
    drivers,
    passenger,
    setPassenger,
  };
}