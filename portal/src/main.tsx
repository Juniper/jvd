import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { redirectLegacyLinks } from "@/lib/legacyRedirect";
import "./styles.css";

// Links written for the single-page portal (`#snips…`, `#generator…`) open their own page once
// that page is enabled in routes.json; nothing renders while the browser is leaving.
if (!redirectLegacyLinks()) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
