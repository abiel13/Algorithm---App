import { useState } from "react";
import { type HistoryState } from "../types/history";

export function useHistory() {
  const [currentText, setCurrentText] = useState("");

  const [history, setHistory] = useState<HistoryState[]>([
    {
      id: 1,
      content: "",
      createdAt: new Date(),
    },
  ]);

  function commitState() {
    if (currentText === history[history.length - 1].content) return;

    const snapshot: HistoryState = {
      id: Date.now(),
      content: currentText,
      createdAt: new Date(),
    };

    setHistory((prev) => [...prev, snapshot]);
  }

  function undo() {
    if (history.length <= 1) return;

    const updated = history.slice(0, -1);

    setHistory(updated);

    setCurrentText(updated[updated.length - 1].content);
  }

  function clear() {
    setCurrentText("");

    setHistory([
      {
        id: 1,
        content: "",
        createdAt: new Date(),
      },
    ]);
  }

  return {
    currentText,
    setCurrentText,

    history,

    commitState,
    undo,
    clear,
  };
}