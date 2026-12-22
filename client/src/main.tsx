import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
if (root.hasAttribute("data-home") && location.pathname === "/") {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
