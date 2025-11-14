import { useContext } from "react";
import { SparkContext } from "../context/SparkContext";

export default function RhymesList() {
  const { state, fetchRhymes, fetchRelated, dispatch } =
    useContext(SparkContext);

  const { word, rhymes, related, mode } = state;

  if (!word) return null;

  const wordsToShow = mode === "rhyme" ? rhymes : related;

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h3 style={{ fontFamily: "var(--font-logo)" }}>
        {mode === "rhyme"
          ? `Rhymes with “${word}”`
          : `Words related to “${word}”`}
      </h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {wordsToShow.slice(0, 60).map((item, i) => (
          <li
            key={i}
            style={{
              margin: "4px 0",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            {item.word}
          </li>
        ))}
      </ul>

      {/* TOGGLE BUTTON */}
      <button
        onClick={() => {
          const newMode = mode === "rhyme" ? "related" : "rhyme";
          dispatch({ type: "SET_MODE", payload: newMode });

          if (newMode === "related") fetchRelated(word);
          if (newMode === "rhyme") fetchRhymes(word);
        }}
        style={{
          marginTop: "1rem",
          background: "none",
          border: "1px solid #fff",
          color: "#fff",
          padding: "8px 14px",
          cursor: "pointer",
        }}
      >
        {mode === "rhyme" ? "Show Related Words" : "Show Rhymes"}
      </button>
    </div>
  );
}
