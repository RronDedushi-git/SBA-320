import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";
import { SparkProvider } from "./context/SparkContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <SparkProvider>
    <App />
  </SparkProvider>
);
