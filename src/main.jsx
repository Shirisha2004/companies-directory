import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
  // Vite template usually has <div id="root"></div> in index.html
  throw new Error("Root element not found — ensure index.html contains <div id=\"root\"></div>");
}

const root = ReactDOM.createRoot(rootEl);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
