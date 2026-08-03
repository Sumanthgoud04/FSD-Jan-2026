import AppWithUseMemo from "./AppWithUseMemo";
import AppWithoutUseMemo from "./AppWithoutUseMemo";

function App() {
  return <AppWithUseMemo />;

  // To demonstrate the "Before useMemo" version,
  // comment the line above and uncomment the line below.
  //return <AppWithoutUseMemo />;
}

export default App;