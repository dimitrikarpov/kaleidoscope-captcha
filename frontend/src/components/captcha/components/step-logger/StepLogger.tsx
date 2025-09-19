import classNames from "classnames"
import { useContext } from "react"
import { PuzzleMapWalkerContext } from "../../../../services/puzzle-map-walker/PuzzleMapWalkerContext"
import Styles from "./StepLogger.module.css"

type Props = {
  stepNumber: number
}

export function StepLogger({ stepNumber }: Props) {
  const { getInstance: getPuzzleWalker } = useContext(PuzzleMapWalkerContext)
  const puzzleWalker = getPuzzleWalker()
  const data = puzzleWalker?.logStep()

  if (!data) return null

  return (
    <div className={Styles.container}>
      <div className={Styles["step-logger"]}>
        {data.map(({ transition, state, mark }, index) => {
          const transitionInfo = `${transition[0]}, ${transition[1]}`
          const stateInfo = state ? "1" : "0"
          const classes = classNames(Styles["step-logger-transition"], {
            [Styles["step-logger-transition-marked"]]: mark,
          })

          return (
            <div className={Styles["step-logger-entry"]} key={index}>
              <div className={classes}>{transitionInfo}</div>
              <div>{stateInfo}</div>
            </div>
          )
        })}
      </div>
      <p>step: {stepNumber}</p>
    </div>
  )
}
