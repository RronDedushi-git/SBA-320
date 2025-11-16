import { useContext, useEffect, useState } from "react";
import { SparkContext } from "../context/SparkContext";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function RhymesList() {
  const { state, fetchWords, dispatch } = useContext(SparkContext);
  const { rhymes, word } = state;

  const [mode, setMode] = useState("rhyme");
  const [count, setCount] = useState(40);
  const [visible, setVisible] = useState([]);

  // meaning state
  const [selectedWord, setSelectedWord] = useState("");
  const [definition, setDefinition] = useState(null);
  const [loadingDef, setLoadingDef] = useState(false);

  function isValidDictionaryWord(w) {
    return /^[a-zA-Z]+$/.test(w);
  }

  async function fetchDefinition(w) {
    setSelectedWord(w);
    setDefinition(null);
    setLoadingDef(true);

    if (!isValidDictionaryWord(w)) {
      setDefinition({
        word: w,
        part: "",
        definition: "No standard dictionary definition found.",
        example: "",
      });
      setLoadingDef(false);
      return;
    }

    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${w}`
      );
      const data = await res.json();

      if (Array.isArray(data)) {
        const entry = data[0];
        const meaning = entry.meanings?.[0];
        const def = meaning?.definitions?.[0];

        setDefinition({
          word: entry.word,
          part: meaning?.partOfSpeech || "",
          definition: def?.definition || "No dictionary definition found.",
          example: def?.example || "",
        });
      } else {
        setDefinition({
          word: w,
          part: "",
          definition: "No standard dictionary definition found.",
          example: "",
        });
      }
    } catch (err) {
      setDefinition({
        word: w,
        definition: "No standard dictionary definition found.",
        example: "",
        part: "",
      });
    } finally {
      setLoadingDef(false);
    }
  }

  useEffect(() => {
    if (!rhymes || rhymes.length === 0) {
      setVisible([]);
      return;
    }
    setVisible(shuffle(rhymes).slice(0, count));
  }, [rhymes, count]);

  if (!word) return null;

  return (
    <div style={{ textAlign: "center" }}>
      <h3 style={{ fontFamily: "var(--font-logo)" }}>
        {mode === "rhyme"
          ? `Rhymes with “${word}”`
          : `Words related to “${word}”`}
      </h3>

      {/* 3-column list is handled by global ul CSS */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visible.map((item, i) => (
          <li
            key={`${item.word}-${i}`}
            onClick={() => fetchDefinition(item.word)}
            style={{
              margin: "4px 0",
              cursor: "pointer",
              transition: "0.2s",
              textDecoration: "underline",
            }}
          >
            {item.word}
          </li>
        ))}
      </ul>

      {/* BUTTONS */}
      <div
        style={{
          marginTop: "1.2rem",
          display: "flex",
          gap: 8,
          justifyContent: "center",
          flexWrap: "wrap",
          fontFamily: "var(--font-main)",
        }}
      >
        <button
          onClick={() => {
            const newMode = mode === "rhyme" ? "related" : "rhyme";
            setMode(newMode);
            setCount(40);
            setSelectedWord("");
            setDefinition(null);
            fetchWords(word, newMode);
          }}
          style={{
            background: "none",
            border: "1px solid #fff",
            color: "#fff",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          {mode === "rhyme" ? "Show Related Words" : "Show Rhymes"}
        </button>

        <button
          onClick={() => setVisible(shuffle(rhymes).slice(0, count))}
          style={{
            background: "none",
            border: "1px solid #fff",
            color: "#fff",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          Refresh 🔁
        </button>

        <button
          onClick={() => setCount((c) => Math.min(c + 20, 200))}
          style={{
            background: "none",
            border: "1px solid #fff",
            color: "#fff",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          Show More +20
        </button>

        {/* NEW: CLEAR BUTTON (OG + your new feature) */}
        <button
          onClick={() => {
            // local state reset
            setSelectedWord("");
            setDefinition(null);
            setVisible([]);
            setCount(40);
            setMode("rhyme");

            // global state reset
            dispatch({ type: "SET_WORD", payload: "" });
            dispatch({ type: "SET_RHYMES", payload: [] });
          }}
          style={{
            background: "none",
            border: "1px solid #fff",
            color: "#fff",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>

      {/* DEFINITION BOX AT THE BOTTOM (OG behavior) */}
      {selectedWord && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px solid #333",
            width: "60%",
            marginLeft: "auto",
            marginRight: "auto",
            textAlign: "left",
            background: "#1a1a1a",
            borderRadius: "6px",
            fontFamily: "var(--font-main)",
          }}
        >
          {loadingDef ? (
            <p>Loading meaning...</p>
          ) : definition ? (
            <>
              <h4 style={{ marginBottom: "0.5rem" }}>
                {definition.word}{" "}
                {definition.part && (
                  <span style={{ color: "#aaa", fontSize: "0.9rem" }}>
                    ({definition.part})
                  </span>
                )}
              </h4>

              <p style={{ color: "#ddd" }}>{definition.definition}</p>

              {definition.example && (
                <p style={{ marginTop: "0.5rem", color: "#888" }}>
                  <i>“{definition.example}”</i>
                </p>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
