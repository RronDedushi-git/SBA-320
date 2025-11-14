import "./App.css";
import SearchBar from "./components/SearchBar";
import RhymesList from "./components/RhymesList";

function App() {
  return (
    <div className="App">
      <h1
        style={{
          fontFamily: "var(--font-logo)",
          letterSpacing: "1px",
        }}
      >
        SPARK <span style={{ color: "var(--color-accent)" }}>⚡</span>
      </h1>

      <p
        style={{
          fontFamily: "var(--font-alt)",
          color: "var(--color-subtext)",
          marginTop: "0.5rem",
          fontSize: "0.9rem",
        }}
      >
        Find rhymes & related words to ignite your creativity.
      </p>

      <SearchBar />
      <RhymesList />
    </div>
  );
}

export default App;
