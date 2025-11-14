import { useContext, useEffect, useState, useRef } from "react";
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
  const { state, fetchWords } = useContext(SparkContext);
  const { rhymes, word, loading } = state;

  const [mode, setMode] = useState("rhyme");
  const [count, setCount] = useState(40);
  const [visible, setVisible] = useState([]);

  const [selectedWord, setSelectedWord] = useState("");
  const [definition, setDefinition] = useState(null);
  const [loadingDef, setLoadingDef] = useState(false);

  const defRef = useRef(null);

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

      if (defRef.current) {
        defRef.current.scrollIntoView({ behavior: "smooth" });
      }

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
          definition: "No dictionary definition found.",
          example: "",
        });
      }
    } catch {
      setDefinition({
        word: w,
        definition: "No dictionary definition found.",
        example: "",
        part: "",
      });
    } finally {
      setLoadingDef(false);

      if (defRef.current) {
        defRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  useEffect(() => {
    if (rhymes.length === 0) return;
    setVisible(shuffle(rhymes).slice(0, count));
  }, [rhymes, count]);

  if (!word) return null;

  if (loading) {
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          color: "#aaa",
          fontFamily: "var(--font-main)",
        }}
      >
        Loading…
      </p>
    );
  }

  if (rhymes.length === 0) {
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          color: "#aaa",
          fontFamily: "var(--font-main)",
        }}
      >
        No results yet. Try a different word.
      </p>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h3 style={{ fontFamily: "var(--font-logo)", marginBottom: "1rem" }}>
        {mode === "rhyme"
          ? `Rhymes with “${word}”`
          : `Words related to “${word}”`}
      </h3>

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
        {visible.map((item, i) => (
          <li
            key={`${item.word}-${i}`}
            onClick={() => fetchDefinition(item.word)}
            style={{
              margin: "4px 0",
              cursor: "pointer",
              textDecoration: "underline",
              transition: "0.2s",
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
          gap: 8,
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => {
            const newMode = mode === "rhyme" ? "related" : "rhyme";
            setMode(newMode);
            fetchWords(word, newMode);
            setCount(40);
          }}
          style={{
            background: "none",
            border: "1px solid #fff",
            color: "#fff",
            padding: "6px 12px",
            cursor: "pointer",
            fontFamily: "var(--font-main)",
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
            fontFamily: "var(--font-main)",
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
            fontFamily: "var(--font-main)",
          }}
        >
          Show More +20
        </button>
      </div>

      {selectedWord && (
        <div
          ref={defRef}
          style={{
            marginTop: "2rem",
            padding: "1.2rem",
            border: "1px solid #444",
            width: "75%",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
            background: "#111",
            borderRadius: "6px",
            textAlign: "left",
            color: "#eee",
            boxShadow: "0px 0px 12px rgba(0,0,0,0.4)",
          }}
        >
          {loadingDef ? (
            <p>Loading meaning...</p>
          ) : definition ? (
            <>
              <h4 style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}>
                {definition.word}{" "}
                {definition.part && (
                  <span
                    style={{
                      color: "#aaa",
                      fontSize: "0.9rem",
                      marginLeft: "4px",
                    }}
                  >
                    ({definition.part})
                  </span>
                )}
              </h4>

              <p style={{ color: "#ddd", lineHeight: "1.5" }}>
                {definition.definition}
              </p>

              {definition.example && (
                <p
                  style={{
                    marginTop: "0.5rem",
                    color: "#888",
                    fontStyle: "italic",
                  }}
                >
                  “{definition.example}”
                </p>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
