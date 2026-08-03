import { useState } from "react";
import Child from "./Child";

function AppWithoutUseMemo() {
  const [count, setCount] = useState(0);

  console.log("Parent Component Rendered");

  /*
    Even though the array contents never change,
    this array is recreated every time the parent renders.

    React.memo compares object references.
    Since a new array is created on every render,
    React thinks the prop changed, so the child re-renders.
  */
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Without useMemo</h1>

      <h2>Counter : {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <hr />

      <Child fruits={fruits} />
    </div>
  );
}

export default AppWithoutUseMemo;