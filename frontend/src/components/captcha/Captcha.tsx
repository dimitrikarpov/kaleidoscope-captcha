import { useContext, useEffect, useRef, useState } from "react"
import { PuzzleMapWalkerContext } from "../../services/puzzle-map-walker/PuzzleMapWalkerContext"
import Slider from "./components/slider/Slider"
import Puzzle, { type PuzzleHandle } from "./components/puzzle/Puzzle"
import Styles from "./Captcha.module.css"

type Props = {
  image: string
  onSubmit: (stepNumber: number) => void
}

function Captcha({ image, onSubmit }: Props) {
  const [stepNumber, setStepNumber] = useState<number>(0)
  const puzzleRef = useRef<PuzzleHandle>(null)

  const { getInstance: getPuzzleWalker } = useContext(PuzzleMapWalkerContext)
  const puzzleWalker = getPuzzleWalker()

  const onPrevClick = () => {
    if (!puzzleWalker) return

    const transition = puzzleWalker.prev()

    puzzleRef?.current?.swapImages(transition)
    setStepNumber((stepNumber) => --stepNumber)
  }

  const onNextClick = () => {
    if (!puzzleWalker) return

    const transition = puzzleWalker.next()

    puzzleRef?.current?.swapImages(transition)
    setStepNumber((stepNumber) => ++stepNumber)
  }

  const onSubmitClick = () => {
    onSubmit(stepNumber)
  }

  useEffect(() => {
    puzzleRef.current?.displayPuzzle(image)
  }, [image])

  return (
    <div>
      {/* {isCompleted && <Confetti />} */}

      <div className={Styles.container}>
        <Puzzle ref={puzzleRef} />
        <Slider
          value={stepNumber}
          onPrevClick={onPrevClick}
          onNextClick={onNextClick}
        />
        <button onClick={onSubmitClick}>submit</button>
      </div>

      {/* <StepLogger stepNumber={stepNumber} /> */}
    </div>
  )
}

export default Captcha
