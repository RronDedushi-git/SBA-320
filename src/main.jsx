import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { SparkProvider } from "./context/SparkContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SparkProvider>
      <App />
    </SparkProvider>
  </React.StrictMode>
);
