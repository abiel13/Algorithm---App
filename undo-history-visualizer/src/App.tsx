import CurrentDocument from "./components/CurrentDocument";
import Controls from "./components/Controls";
import Editor from "./components/Editor";
import HistoryStack from "./components/HistoryStack";
import Stats from "./components/Stats";
import { useHistory } from "./hooks/useHistory";

export default function App() {
  const {
    currentText,
    setCurrentText,
    history,
    commitState,
    undo,
    clear,
  } = useHistory();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-black text-center">
          Stack Studio
        </h1>

        <p className="text-center text-slate-400 mt-3 mb-10 text-lg">
          Learn how Undo works using a Stack (LIFO)
        </p>

        <Editor
          value={currentText}
          onChange={setCurrentText}
        />

        <div className="mt-6">
          <Controls
            onCommit={commitState}
            onUndo={undo}
            onClear={clear}
            canUndo={history.length > 1}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-10">

          <CurrentDocument
            text={currentText}
          />

          <HistoryStack
            history={history}
          />

        </div>

        <Stats
          history={history}
          currentText={currentText}
        />

      </div>

    </div>
  );
}