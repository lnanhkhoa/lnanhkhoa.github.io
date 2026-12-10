import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/app.css";
import { companies, work } from "./data";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Warm the cache for company/project logos once the first render is done, so
// Experience and Work show them immediately instead of popping in.
const warmLogos = () => {
  for (const src of new Set([...companies.map((c) => c.logo), ...work.map((w) => w.logo)])) {
    if (src) new Image().src = `${import.meta.env.BASE_URL}${src}`;
  }
};
if ("requestIdleCallback" in window) requestIdleCallback(warmLogos, { timeout: 2000 });
else setTimeout(warmLogos, 1000);
