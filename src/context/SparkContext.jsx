import { createContext, useReducer } from "react";

export const SparkContext = createContext();

const initialState = {
  word: "",
  rhymes: [],
  loading: false,
};

function sparkReducer(state, action) {
  switch (action.type) {
    case "SET_WORD":
      return { ...state, word: action.payload };

    case "SET_RHYMES":
      return { ...state, rhymes: action.payload };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "CLEAR_ALL":
      return { ...state, word: "", rhymes: [] };

    default:
      return state;
  }
}

export function SparkProvider({ children }) {
  const [state, dispatch] = useReducer(sparkReducer, initialState);

  async function fetchRhymes(word) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const res = await fetch(`https://api.datamuse.com/words?rel_rhy=${word}`);
      const data = await res.json();
      dispatch({ type: "SET_RHYMES", payload: data });
    } catch (err) {
      console.error("Error fetching rhymes:", err);
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function fetchRelated(word) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const res = await fetch(`https://api.datamuse.com/words?ml=${word}`);
      const data = await res.json();
      dispatch({ type: "SET_RHYMES", payload: data });
    } catch (err) {
      console.error("Error fetching related words:", err);
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  function fetchWords(word, mode) {
    return mode === "related" ? fetchRelated(word) : fetchRhymes(word);
  }

  function clearAll() {
    dispatch({ type: "CLEAR_ALL" });
  }

  return (
    <SparkContext.Provider
      value={{
        state,
        dispatch,
        fetchRhymes,
        fetchRelated,
        fetchWords,
        clearAll,
      }}
    >
      {children}
    </SparkContext.Provider>
  );
}
