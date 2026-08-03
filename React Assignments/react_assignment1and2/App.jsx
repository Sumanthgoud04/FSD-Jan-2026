//import { useState } from 'react'
//import CardTab from './CardTab';
import "./App.css";
import CharacterTable from "./Components/CharacterTable";
import CharacterSearch from "./Components/CharacterSearch";
function App() {
    return(
      <div className="container">
        <h1>The Rick and Morty API Assignment</h1>

        <CharacterTable/>

        <hr/>

        <CharacterSearch/>
      </div>

  );
}
  

export default App
