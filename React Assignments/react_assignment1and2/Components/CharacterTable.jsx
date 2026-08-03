import { useEffect, useState } from "react";
import "./CharacterTable.css";

function CharacterTable() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Fetching character table...");

    const fetchCharacters = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          "https://rickandmortyapi.com/api/character"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch characters");
        }

        const data = await response.json();

        setCharacters(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) {
    return <h2>Loading characters...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (
    <div className="table_container">
      <h2>Character Table</h2>

      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Status</th>
            <th>Species</th>
            <th>Gender</th>
            <th>Origin</th>
          </tr>
        </thead>

        <tbody>
          {characters.map((character) => (
            <tr key={character.id}>
              <td>
                <img src={character.image} alt={character.name} />
              </td>

              <td>{character.name}</td>

              <td>{character.status}</td>

              <td>{character.species}</td>

              <td>{character.gender}</td>

              <td>{character.origin.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CharacterTable;