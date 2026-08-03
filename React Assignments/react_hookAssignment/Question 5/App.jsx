import { useCallback, useMemo, useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);

  /*
    useMemo keeps the style object reference the same.

    If you remove useMemo, a new style object is created
    on every render and React.memo will re-render the child.
  */
  const style = useMemo(() => {
    return { color: "red" };
  }, []);

  /*
    useCallback keeps the function reference the same.

    If you remove useCallback, a new function is created
    on every render and React.memo will re-render the child.
  */
  const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, []);

  /*
    Both useMemo and useCallback are required.

    If only the style object is memoized,
    but the function changes, the child still re-renders.

    If only the function is memoized,
    but the style object changes, the child still re-renders.
  */

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fix Object and Function Props</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <hr />

      <Child
        style={style}
        onButtonClick={handleClick}
      />
    </div>
  );
}

export default App;