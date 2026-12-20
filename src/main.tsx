import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/smiley-sans/index.css";
import "@fontsource-variable/noto-sans-sc/index.css";
import "@fontsource-variable/geist-mono/index.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
