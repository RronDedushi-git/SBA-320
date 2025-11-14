import { createContext, useReducer } from "react";

export const SparkContext = createContext();

const initialState = {
  word: "",
  rhymes: [],
  mode: "rhyme",
};

function sparkReducer(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}

export function SparkProvider({ children }) {
  const [state, dispatch] = useReducer(sparkReducer, initialState);

  return (
    <SparkContext.Provider value={{ state, dispatch }}>
      {children}
    </SparkContext.Provider>
  );
}
