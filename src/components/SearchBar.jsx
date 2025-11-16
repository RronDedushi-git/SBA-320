import { useContext, useState } from "react";
import { SparkContext } from "../context/SparkContext";

export default function SearchBar() {
  const { fetchWords } = useContext(SparkContext);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    fetchWords(input.trim(), "rhyme"); // start with rhymes
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        textAlign: "center",
        marginBottom: "1rem",
        fontFamily: "var(--font-main)",
      }}
    >
      <input
        type="text"
        placeholder="Enter a word..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "6px",
          width: "200px",
          borderRadius: "4px",
          border: "1px solid #444",
          background: "#222",
          color: "#fff",
          fontFamily: "var(--font-main)",
        }}
      />
      <button
        type="submit"
        style={{
          marginLeft: "8px",
          padding: "6px 12px",
          background: "var(--color-accent)",
          border: "none",
          cursor: "pointer",
          fontFamily: "var(--font-main)",
        }}
      >
        Inspire Me
      </button>
    </form>
  );
}
