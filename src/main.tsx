import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bowlby-one";
import "@fontsource-variable/mona-sans/wdth.css";
import "./styles/site.css";
import { keepAddressClean } from "./cleanAddress";
import { App } from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("#root missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

keepAddressClean(true);
