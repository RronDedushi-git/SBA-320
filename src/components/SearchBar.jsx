import { useState } from "react";

export default function SearchBar() {
  const [input, setInput] = useState("");

  return (
    <div style={{ marginTop: "2rem" }}>
      <input
        type="text"
        placeholder="Enter a word..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "0.6rem",
          width: "200px",
          borderRadius: "4px",
          border: "1px solid #333",
          background: "#000",
          color: "#fff",
        }}
      />

      <button
        style={{
          marginLeft: "0.5rem",
          padding: "0.6rem 1rem",
          background: "var(--color-accent)",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Inspire Me
      </button>
    </div>
  );
}
