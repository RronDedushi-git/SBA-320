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

    default:
      return state;
  }
}

export function SparkProvider({ children }) {
  const [state, dispatch] = useReducer(sparkReducer, initialState);

  //   console.log("STATE:", state);

  return (
    <SparkContext.Provider value={{ state, dispatch }}>
      {children}
    </SparkContext.Provider>
  );
}
