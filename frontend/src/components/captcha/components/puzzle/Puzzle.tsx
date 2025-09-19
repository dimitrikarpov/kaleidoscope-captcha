import { forwardRef, useCallback, useImperativeHandle, useRef } from "react"
import { replacePuzzleImages } from "./replacePuzzleImages"

export type PuzzleHandle = {
  displayPuzzle: (image: string) => void
  swapImages: ([source, destination]: [number, number]) => void
}

const Puzzle = forwardRef<PuzzleHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const displayPuzzle = useCallback((image: string) => {
    const imgElement = new Image()
    imgElement.src = `data:image/png;base64,${image}`

    imgElement.addEventListener("load", () => {
      const ctx = canvasRef.current?.getContext("2d")
      if (!ctx) return

      ctx.drawImage(imgElement, 0, 0, 600, 600)
    })
  }, [])

  const swapImages = useCallback(([source, destination]: [number, number]) => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return

    replacePuzzleImages(source, destination, ctx)
  }, [])

  useImperativeHandle(ref, () => ({
    displayPuzzle,
    swapImages,
  }))

  return <canvas ref={canvasRef} id="canvas" width="600" height="600"></canvas>
})

export default Puzzle
