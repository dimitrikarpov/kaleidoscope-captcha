import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { PuzzleMapWalkerProvider } from "./services/puzzle-map-walker/PuzzleMapWalkerProvider.tsx"

createRoot(document.getElementById("root")!).render(
  <PuzzleMapWalkerProvider>
    <App />
  </PuzzleMapWalkerProvider>,
)
