import "./styles.css";
import { initialCharacters } from "./data/characters";
import Home from "./pages/Home";
import CharacterList from "./pages/CharacterList";
import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar";

export default function App() {
  return (
    <main>
      <NavBar></NavBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<CharacterList characters={initialCharacters} />} />
        <Route path="*" element={<h1>Boohoo</h1>} />
      </Routes>
    </main>
    
  );
}
