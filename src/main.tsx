import "@ant-design/v5-patch-for-react-19";
import { createRoot } from "react-dom/client";
import * as React from "react";
import App from "./App.tsx";

const rootElement = document.getElementById("root") as HTMLElement;

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
