import { useEffect, useState } from "react";
import "./CharacterSearch.css";

function CharacterSearch() {
  const [search, setSearch] = useState("");
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Don't fetch when input is empty
    if (search.trim() === "") {
      setCharacters([]);
      setError("");
      return;
    }

    // Debounce: wait 500ms after user stops typing
    const timer = setTimeout(() => {
      fetchCharacters();
    }, 500);

    // Cleanup previous timer
    return () => clearTimeout(timer);

    async function fetchCharacters() {
      console.log("Searching for:", search);

      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/?name=${search}`
        );

        // API returns 404 when there are no matches
        if (response.status === 404) {
          setCharacters([]);
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error("Something went wrong.");
        }

        const data = await response.json();
        setCharacters(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  }, [search]);

  return (
    <div className="search-container">
      <h2>Search Characters</h2>

      <input
        type="text"
        placeholder="Search character name here..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <h3 className="loading">Loading...</h3>}

      {error && <h3 className="error">{error}</h3>}

      {!loading &&
        !error &&
        search.trim() !== "" &&
        characters.length === 0 && (
          <h3>No Results Found</h3>
        )}

      <div className="card-container">
        {characters.map((character) => (
          <div className="card" key={character.id}>
            <img src={character.image} alt={character.name} />

            <h3>{character.name}</h3>

            <p>
              <strong>Status:</strong> {character.status}
            </p>

            <p>
              <strong>Species:</strong> {character.species}
            </p>

            <p>
              <strong>Gender:</strong> {character.gender}
            </p>

            <p>
              <strong>Last Known Location:</strong>{" "}
              {character.location.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CharacterSearch;