import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { assertSamples } from "./model";
import "./styles.css";

if (import.meta.env.DEV) {
  assertSamples();
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
