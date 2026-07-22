interface Props {
  text: string;
}

export default function CurrentDocument({
  text,
}: Props) {
  return (
    <div>

      <h2 className="text-2xl font-bold mb-5">
        Current Document
      </h2>

      <div
        className="
        rounded-2xl
        border
        border-slate-700
        bg-slate-950
        p-6
        min-h-[220px]
        whitespace-pre-wrap
        text-lg
        "
      >
        {text || (
          <span className="text-slate-500">
            Empty document...
          </span>
        )}
      </div>

    </div>
  );
}