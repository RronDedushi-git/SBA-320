import SearchBar from "./components/SearchBar";
import RhymesList from "./components/RhymesList";
import "./App.css";

function App() {
  return (
    <div
      className="App"
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        textAlign: "center",
        paddingTop: "3rem",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-logo)",
          letterSpacing: "2px",
          marginBottom: "0.5rem",
        }}
      >
        SPARK <span style={{ color: "var(--color-accent)" }}>⚡</span>
      </h1>

      <p
        style={{
          fontFamily: "var(--font-alt)",
          fontSize: "0.9rem",
          color: "var(--color-subtext)",
          marginBottom: "1.5rem",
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
