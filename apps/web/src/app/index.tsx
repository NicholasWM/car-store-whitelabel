import { createRoot } from "react-dom/client";
import { App } from "./app.js";
import "./styles/global.css";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<App />);
}
