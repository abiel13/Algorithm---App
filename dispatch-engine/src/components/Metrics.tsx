interface Props {
  totalDrivers: number;
  checks: number;
}

export default function Metrics({
  totalDrivers,
  checks,
}: Props) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 mt-6">

      <h2 className="text-2xl font-bold mb-6">
        Dispatch Metrics
      </h2>

      <div className="space-y-5">

        <div className="flex justify-between">
          <span className="text-slate-400">
            Drivers
          </span>

          <span className="font-bold">
            {totalDrivers}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            Distance Checks
          </span>

          <span className="font-bold text-red-400">
            {checks}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            Algorithm
          </span>

          <span className="text-yellow-400">
            Brute Force
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-slate-800 p-4">

          <p className="text-sm text-slate-300">
            Every  request checks every driver using a loop.
          </p>

        </div>

      </div>

    </div>
  );
}