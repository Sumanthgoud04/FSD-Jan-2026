import { useState } from "react";

function AppWithoutUseMemo() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Create an array of 5000 items
  const items = Array.from({ length: 5000 }, (_, index) => ({
    id: index + 1,
    name: `Item ${index + 1}`,
  }));

  // Filtering logic WITHOUT useMemo
  console.log("Filtering items... Search:", search);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <h1>Without useMemo</h1>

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

export default AppWithoutUseMemo;