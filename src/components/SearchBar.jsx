import { useState, useContext } from "react";
import { SparkContext } from "../context/SparkContext";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const { dispatch, fetchRhymes } = useContext(SparkContext);

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;

    dispatch({ type: "SET_WORD", payload: input.trim() });
    fetchRhymes(input.trim());
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "2rem" }}>
      <input
        type="text"
        placeholder="Enter a word..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "0.6rem",
          width: "220px",
          borderRadius: "4px",
          border: "1px solid #333",
          background: "#000",
          color: "#fff",
        }}
      />

      <button
        type="submit"
        style={{
          marginLeft: "0.5rem",
          padding: "0.6rem 1rem",
          background: "var(--color-accent)",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
          fontFamily: "var(--font-main)",
        }}
      >
        Inspire Me
      </button>
    </form>
  );
}
