import { useContext, type ChangeEventHandler } from "react"
import { PuzzleMapWalkerContext } from "../../../../services/puzzle-map-walker/PuzzleMapWalkerContext"
import Styles from "./Slider.module.css"

type Props = {
  onPrevClick: () => void
  onNextClick: () => void
  value: number
}

function Slider({ onPrevClick, onNextClick, value }: Props) {
  const { getInstance: getPuzzleWalker } = useContext(PuzzleMapWalkerContext)
  const puzzleWalker = getPuzzleWalker()

  const disablePrevButton = !puzzleWalker?.canMoveBackward()
  const disableNextButton = !puzzleWalker?.canMoveForward()

  const onSliderMove: ChangeEventHandler<HTMLInputElement> = (e) => {
    const handler = e.target.valueAsNumber > value ? onNextClick : onPrevClick
    handler()
  }

  return (
    <div className={Styles.sliderBar}>
      <input
        type="range"
        min={0}
        max={28}
        step={1}
        onChange={onSliderMove}
        className={Styles.sliderInput}
        value={String(value)}
      />

      <div>
        <button onClick={onPrevClick} disabled={disablePrevButton}>
          ◀️
        </button>

        <button onClick={onNextClick} disabled={disableNextButton}>
          ▶️
        </button>
      </div>
    </div>
  )
}

export default Slider
