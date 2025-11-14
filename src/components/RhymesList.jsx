import { useContext } from "react";
import { SparkContext } from "../context/SparkContext";

export default function RhymesList() {
  const { state } = useContext(SparkContext);
  const { rhymes, word } = state;

  if (!word) return null;

  return (
    <div style={{ marginTop: "2rem" }}>
      <h3 style={{ color: "var(--color-accent)" }}>Rhymes with “{word}”</h3>

      {rhymes.length === 0 ? (
        <p>No rhymes found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {rhymes.map((item, i) => (
            <li key={i} style={{ margin: "5px 0" }}>
              {item.word}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
