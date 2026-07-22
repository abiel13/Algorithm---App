interface EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function Editor({
  value,
  onChange,
}: EditorProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Type something..."
      className="
      w-full
      h-48
      rounded-2xl
      bg-slate-950
      border
      border-slate-700
      p-5
      outline-none
      resize-none
      text-lg
      focus:border-sky-500
      transition"
    />
  );
}