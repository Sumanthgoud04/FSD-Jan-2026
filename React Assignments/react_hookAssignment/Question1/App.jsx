import { useEffect, useRef, useState } from "react";
//import "./App.css";

function App() {

  const [value, setValue] = useState("");

  const previousValue = useRef("");

  useEffect(() => {
    
    console.log({
      currentValue: value || "None",
      previousValue: previousValue.current || "None",
    });

    // Store the current value so it becomes
    // the previous value on the next render.
    previousValue.current = value;
  }, [value]);

  return (
    <div className="container">
      <h1>Previous Value Tracker</h1>

      <input
        type="number"
        placeholder="Enter a number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="result">
        <h2>
          Current Value : <span>{value || "None"}</span>
        </h2>

        <h2>
          Previous Value : <span>{previousValue.current || "None"}</span>
        </h2>
      </div>
    </div>
  );
}

export default App;

/*
    useRef stores the previous value without causing a re-render.

    Why not use useState?
    If we used useState for the previous value, updating it would
    trigger another render. We only want to remember the previous
    value from the last render, so useRef is the correct choice.
  */