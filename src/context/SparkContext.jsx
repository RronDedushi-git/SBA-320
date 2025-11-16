import { createContext, useReducer } from "react";

export const SparkContext = createContext();

const initialState = {
  word: "",
  rhymes: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_WORD":
      return { ...state, word: action.payload };
    case "SET_RHYMES":
      return { ...state, rhymes: action.payload };
    default:
      return state;
  }
}

export function SparkProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  async function fetchWords(word, type = "rhyme") {
    try {
      if (!word) return;

      const endpoint =
        type === "rhyme"
          ? `https://api.datamuse.com/words?rel_rhy=${encodeURIComponent(
              word
            )}&max=300`
          : `https://api.datamuse.com/words?ml=${encodeURIComponent(
              word
            )}&max=300`;

      const res = await fetch(endpoint);
      const data = await res.json();

      // save to global state
      dispatch({ type: "SET_WORD", payload: word });
      dispatch({ type: "SET_RHYMES", payload: data });
    } catch (err) {
      console.error("Error fetching words:", err);
    }
  }

  return (
    <SparkContext.Provider value={{ state, dispatch, fetchWords }}>
      {children}
    </SparkContext.Provider>
  );
}
