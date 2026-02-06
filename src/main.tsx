import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import IndexPage from ".";
import "./css/app.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IndexPage />
  </StrictMode>,
);
