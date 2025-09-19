import { useCallback, useRef } from "react"
import { PuzzleMapWalker } from "./PuzzleMapWalker"
import { PuzzleMapWalkerContext } from "./PuzzleMapWalkerContext"
import type { StepsMap } from "../../types"

type PuzzleMapWalkerProviderProps = {
  children: React.ReactNode
}

export const PuzzleMapWalkerProvider = ({
  children,
}: PuzzleMapWalkerProviderProps) => {
  const instanceRef = useRef<PuzzleMapWalker>(undefined)

  const init = useCallback((stepsMap: StepsMap) => {
    instanceRef.current = new PuzzleMapWalker(stepsMap)
  }, [])

  const getInstance = useCallback(() => {
    return instanceRef.current
  }, [])

  const value = {
    init,
    getInstance,
  }

  return (
    <PuzzleMapWalkerContext.Provider value={value}>
      {children}
    </PuzzleMapWalkerContext.Provider>
  )
}
