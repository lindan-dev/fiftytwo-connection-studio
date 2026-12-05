import { createRoot } from "react-dom/client";
import { analytics } from "@heycatch/sdk";
import App from "./App.tsx";
import "./index.css";

analytics.init({
  projectKey: "hck_pk_8sMDUflwmjmGdtmrwGzgCclgNceaiCDD",
  install: {
    framework: "vite-react",
    frameworkVersion: "5",
    agent: "lovable",
  },
  site: "landing",
});

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
