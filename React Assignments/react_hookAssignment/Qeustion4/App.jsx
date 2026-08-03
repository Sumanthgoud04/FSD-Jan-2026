import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React.memo with Inline Object Prop</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <hr />

      {/*
        React.memo compares props using shallow comparison.

        The style prop is an object written inline.
        A new object is created every time the parent renders.

        Even though the contents are identical,
        the object reference changes.

        Therefore React.memo thinks the prop changed
        and the child re-renders.

        Do NOT fix this here.
        Q5 will solve it using useMemo.
      */}

      <Child style={{ color: "red" }} />
    </div>
  );
}

export default App;