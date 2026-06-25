import { useState, useEffect } from "react";

function App() {
  const [display, setDisplay] = useState("");

  const appendValue = (value) => {
    setDisplay((prev) => prev + value);
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  const deleteLast = () => {
    setDisplay((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys = "0123456789+-*/.";

      if (allowedKeys.includes(e.key)) {
        setDisplay((prev) => prev + e.key);
      }

      if (e.key === "Enter") {
        calculate();
      }

      if (e.key === "Backspace") {
        deleteLast();
      }

      if (e.key === "Escape") {
        clearDisplay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [display]);

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "000","00", "0", ".",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 to-slate-700 p-4">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-2xl w-full max-w-sm">
        
        <h1 className="text-white text-center text-2xl font-bold mb-4">
         Calculator
        </h1>

        <input
          type="text"
          value={display}
          readOnly
          className="w-full h-16 mb-4 rounded-lg bg-slate-900 text-white text-right text-3xl px-4 outline-none"
        />

        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={clearDisplay}
            className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-lg font-bold cursor-pointer"
          >
            AC
          </button>

          <button
            onClick={deleteLast}
            className="bg-yellow-500 hover:bg-yellow-600 text-white p-4 rounded-lg font-bold cursor-pointer"
          >
            ⌫
          </button>

          <button
            onClick={() => appendValue("%")}
            className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg font-bold cursor-pointer"
          >
            %
          </button>

          <button
            onClick={() => appendValue("*")}
            className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg font-bold cursor-pointer"
          >
            ×
          </button>

          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => appendValue(btn)}
              className={`p-4 rounded-lg text-white font-semibold transition cursor-pointer
              ${
                [".", "+", "-", "/"].includes(btn)
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-slate-600 hover:bg-slate-500"
              }`}
            >
              {btn}
            </button>
          ))}

          <button
            onClick={calculate}
            className="col-span-4 bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg font-bold text-xl cursor-pointer"
          >
            =
          </button>
        </div>

        
      </div>
    </div>
  );
}

export default App;