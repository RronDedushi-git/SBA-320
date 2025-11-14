import { createContext, useReducer } from "react";

export const SparkContext = createContext();

const initialState = {
  word: "",
  rhymes: [],
  related: [],
  mode: "rhyme",
};

function sparkReducer(state, action) {
  switch (action.type) {
    case "SET_WORD":
      return { ...state, word: action.payload };

    case "SET_RHYMES":
      return { ...state, rhymes: action.payload };

    case "SET_RELATED":
      return { ...state, related: action.payload };

    case "SET_MODE":
      return { ...state, mode: action.payload };

    default:
      return state;
  }
}

export function SparkProvider({ children }) {
  const [state, dispatch] = useReducer(sparkReducer, initialState);

  async function fetchRhymes(word) {
    try {
      const res = await fetch(`https://api.datamuse.com/words?rel_rhy=${word}`);
      const data = await res.json();
      dispatch({ type: "SET_RHYMES", payload: data });
    } catch (err) {
      console.error("Error fetching rhymes:", err);
    }
  }

  async function fetchRelated(word) {
    try {
      const res = await fetch(`https://api.datamuse.com/words?ml=${word}`);
      const data = await res.json();
      dispatch({ type: "SET_RELATED", payload: data });
    } catch (err) {
      console.error("Error fetching related words:", err);
    }
  }

  return (
    <SparkContext.Provider
      value={{ state, dispatch, fetchRhymes, fetchRelated }}
    >
      {children}
    </SparkContext.Provider>
  );
}
