import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { captureUtmParams } from "./lib/leadOrigin";

// Remember campaign tags from the landing URL for the rest of the session.
captureUtmParams();

const container = document.getElementById("root")!;

// Published pages arrive with their content already in the HTML (see
// scripts/prerender.ts): attach to it instead of rendering from scratch.
// index.html empties the container when the HTML belongs to another URL.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
