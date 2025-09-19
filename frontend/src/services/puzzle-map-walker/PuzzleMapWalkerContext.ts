import { createContext } from "react"
import { PuzzleMapWalker } from "./PuzzleMapWalker"
import type { StepsMap } from "../../types"

type PuzzleMapWalkerContextType = {
  init: (stepsMap: StepsMap) => void
  getInstance: () => PuzzleMapWalker | undefined
}

export const PuzzleMapWalkerContext = createContext<PuzzleMapWalkerContextType>(
  {} as PuzzleMapWalkerContextType,
)
