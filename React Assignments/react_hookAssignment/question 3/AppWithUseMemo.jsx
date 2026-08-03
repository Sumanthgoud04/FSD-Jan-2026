import { useMemo, useState } from "react";
import Child from "./Child";

function AppWithUseMemo() {
  const [count, setCount] = useState(0);

  console.log("Parent Component Rendered");

  /*
    useMemo keeps the same array reference across renders.

    If you remove useMemo, a new array will be created on
    every render, causing the React.memo child component
    to re-render unnecessarily.
  */
  const fruits = useMemo(() => {
    console.log("Creating Fruits Array");

    return ["Apple", "Banana", "Orange", "Mango"];
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>With useMemo</h1>

      <h2>Counter : {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <hr />

      <Child fruits={fruits} />
    </div>
  );
}

export default AppWithUseMemo;