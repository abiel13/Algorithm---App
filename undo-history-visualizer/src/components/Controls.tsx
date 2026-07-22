interface ControlsProps {
  onCommit: () => void;
  onUndo: () => void;
  onClear: () => void;
  canUndo: boolean;
}

export default function Controls({
  onCommit,
  onUndo,
  onClear,
  canUndo,
}: ControlsProps) {
  return (
    <div className="flex gap-4 flex-wrap">

      <button
        onClick={onCommit}
        className="bg-green-600 hover:bg-green-500 px-5 py-3 rounded-xl transition"
      >
        Commit State
      </button>

      <button
        disabled={!canUndo}
        onClick={onUndo}
        className="bg-red-600 disabled:bg-slate-700 hover:bg-red-500 px-5 py-3 rounded-xl transition"
      >
        Undo
      </button>

      <button
        onClick={onClear}
        className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl transition"
      >
        Clear
      </button>

    </div>
  );
}