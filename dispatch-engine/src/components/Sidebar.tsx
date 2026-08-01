import type { Driver, Passenger } from "../types/driver";

interface Props {
  passenger: Passenger;
  driver: Driver | null;
  distance: number;
}

export default function Sidebar({
  passenger,
  driver,
  distance,
}: Props) {
  return (
    <div className="bg-slate-900 w-full border border-slate-700 rounded-3xl p-6 h-fit">

      <h2 className="text-2xl font-bold mb-8">
        Dispatch
      </h2>

      <div className="space-y-6">

        <div>

          <p className="text-slate-400">
            Passenger
          </p>

          <h3 className="text-lg font-semibold">
            ({Math.round(passenger.x)}, {Math.round(passenger.y)})
          </h3>

        </div>

        <div>

          <p className="text-slate-400">
            Closest Driver
          </p>

          <h3 className="text-xl font-bold">
            {driver?.name ?? "None"}
          </h3>

        </div>

        <div>

          <p className="text-slate-400">
            Distance
          </p>

          <h3 className="text-xl">
            {distance.toFixed(1)} px
          </h3>

        </div>

        <div>

          <p className="text-slate-400">
            ETA
          </p>

          <h3 className="text-xl">
            {Math.max(1, Math.round(distance / 45))} mins
          </h3>

        </div>

      </div>

    </div>
  );
}