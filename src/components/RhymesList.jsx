import { useContext } from "react";
import { SparkContext } from "../context/SparkContext";

export default function RhymesList() {
  const { state } = useContext(SparkContext);
  const { word, rhymes } = state;

  if (!word) return null;

  if (rhymes.length === 0) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem", color: "#aaa" }}>
        No rhymes found.
      </p>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2
        style={{
          fontFamily: "var(--font-logo)",
          fontSize: "1.6rem",
          color: "#fff",
          marginBottom: "1.4rem",
          letterSpacing: "1px",
        }}
      >
        Rhymes with “{word}”
      </h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          columns: 3,
          columnGap: "20px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        {rhymes.map((item, index) => (
          <li key={index} style={{ margin: "0.3rem 0" }}>
            {item.word}
          </li>
        ))}
      </ul>
    </div>
  );
}
