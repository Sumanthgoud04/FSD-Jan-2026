import { useCallback, useEffect, useMemo, useState } from "react";
import UserCard from "./UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users only once when the component loads
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  /*
    useMemo prevents filtering from running on every render.

    If you remove useMemo,
    filtering will execute whenever any state changes,
    even if the users list and search term stay the same.
  */
  const filteredUsers = useMemo(() => {
    console.log("Filtering Users...");

    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  /*
    useCallback keeps the same function reference.

    If you remove useCallback,
    a new function is created on every render,
    causing all React.memo children to re-render.
  */
  const handleSelect = useCallback((id) => {
    setSelectedUser(id);
  }, []);

  if (loading) {
    return <h2>Loading Users...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Q7 - Search and Select Users</h1>

      <input
        type="text"
        placeholder="Search User..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {filteredUsers.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          selected={selectedUser === user.id}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
}

export default App;