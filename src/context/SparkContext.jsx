import { createContext, useReducer } from "react";

export const SparkContext = createContext();

const initialState = {
  word: "",
  rhymes: [],
  mode: "rhyme",
};

function sparkReducer(state, action) {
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

  return (
    <SparkContext.Provider value={{ state, dispatch, fetchRhymes }}>
      {children}
    </SparkContext.Provider>
  );
}
