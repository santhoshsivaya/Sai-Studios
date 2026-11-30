
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./assets/components/app.jsx";
import "./assets/components/index.css";

createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
