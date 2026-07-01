import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Wireframe } from "./screens/Wireframe";
import { Wireframe as ImportedWireframe } from "./screens/ImportedWireframe";
import { AccSuccess } from "./screens/AccSuccess";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Wireframe />} />
        <Route path="/imported-settings" element={<ImportedWireframe />} />
        <Route path="/acc-success" element={<AccSuccess />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
