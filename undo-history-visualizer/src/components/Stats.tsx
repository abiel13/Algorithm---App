import type { HistoryState } from "../types/history";

interface Props {
  history: HistoryState[];
  currentText: string;
}

export default function Stats({
  history,
  currentText,
}: Props) {
  return (
    <div className="grid md:grid-cols-3 gap-5 mt-10">

      <div className="rounded-2xl bg-slate-800 p-5">

        <p className="text-slate-400">
          Snapshots
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {history.length}
        </h2>

      </div>

      <div className="rounded-2xl bg-slate-800 p-5">

        <p className="text-slate-400">
          Characters
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {currentText.length}
        </h2>

      </div>

      <div className="rounded-2xl bg-slate-800 p-5">

        <p className="text-slate-400">
          Current Version
        </p>

        <h2 className="mt-2 truncate">
          {history[history.length - 1].content || "(empty)"}
        </h2>

      </div>

    </div>
  );
}