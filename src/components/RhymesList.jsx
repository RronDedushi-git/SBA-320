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
  const { state, fetchRhymes, fetchRelated } = useContext(SparkContext);
  const { rhymes, word } = state;

  const [mode, setMode] = useState("rhyme");
  const [count, setCount] = useState(40);
  const [visible, setVisible] = useState([]);

  const [selectedWord, setSelectedWord] = useState("");
  const [definition, setDefinition] = useState(null);
  const [loadingDef, setLoadingDef] = useState(false);

  function isValid(w) {
    return /^[a-zA-Z]+$/.test(w);
  }

  async function fetchDefinition(w) {
    setSelectedWord(w);
    setDefinition(null);
    setLoadingDef(true);

    if (!isValid(w)) {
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
          definition: def?.definition || "",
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
    } catch {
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
    if (rhymes.length === 0) return;
    setVisible(shuffle(rhymes).slice(0, count));
  }, [rhymes, count]);

  if (!word) return null;

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h3 style={{ fontFamily: "var(--font-logo)", marginBottom: "1rem" }}>
        {mode === "rhyme"
          ? `Rhymes with “${word}”`
          : `Words related to “${word}”`}
      </h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {visible.map((item, i) => (
          <li
            key={i}
            onClick={() => fetchDefinition(item.word)}
            style={{
              margin: "4px 0",
              cursor: "pointer",
              textDecoration: "underline",
              transition: ".2s",
            }}
          >
            {item.word}
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: "1.2rem",
          display: "flex",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <button
          onClick={() => {
            const newMode = mode === "rhyme" ? "related" : "rhyme";
            setMode(newMode);
            setCount(40);

            if (newMode === "rhyme") fetchRhymes(word);
            else fetchRelated(word);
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
      </div>

      {selectedWord && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px solid #333",
            width: "60%",
            marginLeft: "auto",
            marginRight: "auto",
            background: "#1a1a1a",
            borderRadius: "6px",
            textAlign: "left",
          }}
        >
          {loadingDef ? (
            <p>Loading meaning...</p>
          ) : (
            definition && (
              <>
                <h4 style={{ marginBottom: ".5rem" }}>
                  {definition.word}{" "}
                  {definition.part && (
                    <span style={{ color: "#aaa", fontSize: ".9rem" }}>
                      ({definition.part})
                    </span>
                  )}
                </h4>

                <p style={{ color: "#ddd" }}>{definition.definition}</p>

                {definition.example && (
                  <p style={{ color: "#888", marginTop: ".5rem" }}>
                    <i>“{definition.example}”</i>
                  </p>
                )}
              </>
            )
          )}
        </div>
      )}
    </div>
  );
}
