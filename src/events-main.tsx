import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bowlby-one";
import "@fontsource-variable/mona-sans/wdth.css";
import "./styles/site.css";
import { keepAddressClean } from "./cleanAddress";
import { EventsPage } from "./components/EventsPage";
import { RoughEdgeFilter } from "./components/RoughEdgeFilter";

const root = document.getElementById("root");
if (!root) throw new Error("#root missing");

createRoot(root).render(
  <StrictMode>
    <RoughEdgeFilter />
    <EventsPage />
  </StrictMode>,
);

keepAddressClean(false);
