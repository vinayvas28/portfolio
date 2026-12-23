import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, MotionConfig } from "framer-motion";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./index.css";
import App from "./App";
import { countVisit } from "./lib/countVisit";

void countVisit();

const loadFeatures = () => import("./motionFeatures").then((r) => r.default);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* reducedMotion="user" makes every Framer animation respect prefers-reduced-motion */}
    <MotionConfig reducedMotion="user">
      {/* strict: throws if a full `motion.*` component sneaks back in and defeats the lazy load */}
      <LazyMotion features={loadFeatures} strict>
        <App />
      </LazyMotion>
    </MotionConfig>
  </StrictMode>,
);
