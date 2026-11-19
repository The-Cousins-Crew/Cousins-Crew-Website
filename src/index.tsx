import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { initTheme } from "./utils/theme";
import { App } from "./App";

initTheme();

const rootEl = document.getElementById("root");
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(<App />);
}