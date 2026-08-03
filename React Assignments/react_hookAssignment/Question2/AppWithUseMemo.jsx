import { useMemo, useState } from "react";

function AppWithUseMemo() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Create an array of 5000 items
  const items = Array.from({ length: 5000 }, (_, index) => ({
    id: index + 1,
    name: `Item ${index + 1}`,
  }));

  /*
    useMemo prevents unnecessary filtering.

    If you remove useMemo, the filter will run every time
    the component re-renders, even when only dark mode changes.
  */
  const filteredItems = useMemo(() => {
    console.log("Filtering items... Search:", search);

    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <h1>With useMemo</h1>

      <input
        type="text"
        placeholder="Search Item..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>

      <hr />

      <h3>Items Found: {filteredItems.length}</h3>

      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default AppWithUseMemo;