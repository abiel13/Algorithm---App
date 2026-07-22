import { useState } from "react";
import "./App.css";

type ValidationResult = {
  valid: boolean;
  message: string;
};

function App() {
  const [code, setCode] = useState(`function build() {
  return [1, 2, 3];
}`);

  const [result, setResult] = useState<ValidationResult | null>(null);

  const validateBrackets = () => {
    const stack: string[] = [];

    const pairs: Record<string, string> = {
      "(": ")",
      "[": "]",
      "{": "}",
    };

    for (let i = 0; i < code.length; i++) {
      const char = code[i];

      if (char === "(" || char === "[" || char === "{") {
        stack.push(char);
      }

      if (char === ")" || char === "]" || char === "}") {
        const lastOpened = stack.pop();

        if (lastOpened === undefined) {
          setResult({
            valid: false,
            message: `Unexpected "${char}" at position ${i}`,
          });
          return;
        }

        if (pairs[lastOpened] !== char) {
          setResult({
            valid: false,
            message: `Expected "${pairs[lastOpened]}", found "${char}"`,
          });
          return;
        }
      }
    }

    if (stack.length > 0) {
      const lastOpened = stack[stack.length - 1];

      setResult({
        valid: false,
        message: `Missing closing "${pairs[lastOpened]}"`,
      });

      return;
    }

    setResult({
      valid: true,
      message: "All brackets are balanced.",
    });
  };

  return (
    <main className="app">
      <section className="validator">
        <header>
          <span>ALGORITHM → Bracket Syntax Check</span>
          <h1>Bracket Check</h1>
          <p>
            A tiny syntax validator built from the stack pattern.
          </p>
        </header>

        <div className="editor">
          <div className="editorBar">
            <div className="dots">
              <i />
              <i />
              <i />
            </div>

            <span>example.ts</span>
          </div>

          <textarea
            value={code}
            spellCheck={false}
            onChange={(e) => {
              setCode(e.target.value);
              setResult(null);
            }}
          />
        </div>

        <button onClick={validateBrackets}>
          Validate brackets
        </button>

        {result && (
          <div className={`result ${result.valid ? "valid" : "invalid"}`}>
            <span>
              {result.valid ? "VALID SYNTAX" : "BRACKET ERROR"}
            </span>

            <strong>{result.message}</strong>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;