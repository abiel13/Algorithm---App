import Driver from "./Driver";
import Passenger from "./Passengers";
import type { Driver as DriverType, Passenger as PassengerType } from "../types/driver";

interface Props {
  drivers: DriverType[];
  passenger: PassengerType;
  selectedId: number | null;
  onMovePassenger: (x: number, y: number) => void;
}

export default function Map({
  drivers,
  passenger,
 selectedId,
  onMovePassenger,
}: Props) {
  return (
    <div
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        onMovePassenger(
          e.clientX - rect.left,
          e.clientY - rect.top
        );
      }}
      className="
      flex-1
      relative
      h-[650px]
      rounded-3xl
      border
      border-slate-700
      bg-slate-900
      overflow-hidden
      cursor-crosshair
      "
    >
     <div className="absolute top-5 left-5 z-50 bg-slate-950/80 px-4 py-2 rounded-xl border border-slate-700">
    Click anywhere to move the passenger
</div> 

      <div
        className="
        absolute
        inset-0
        opacity-20
        "
        style={{
          backgroundImage:
            "linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg,#475569 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {drivers.map((driver) => (
        <Driver
          key={driver.id}
          driver={driver}
          selected={selectedId === driver.id}
        />
      ))}

      <Passenger passenger={passenger} />
    </div>
  );
}