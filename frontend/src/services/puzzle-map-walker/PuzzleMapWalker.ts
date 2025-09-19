import type { StepsMap } from "../../types"

type StepsMapState = Record<
  number,
  {
    transition: [number, number]
    state: boolean
  }
>

export class PuzzleMapWalker {
  private pointer: number
  private stepsMapState: StepsMapState

  constructor(stepsMap: StepsMap) {
    this.pointer = 0
    this.stepsMapState = stepsMap.reduce<StepsMapState>(
      (acc, transition, index) => {
        return { ...acc, [index]: { transition, state: true } }
      },
      {},
    )
  }

  public canMoveForward() {
    const { state } = this.stepsMapState[this.pointer]

    if (this.pointer === 27 && state) return true

    return this.pointer < 27
  }

  public canMoveBackward() {
    const { state } = this.stepsMapState[this.pointer]

    if (this.pointer === 0 && !state) return true

    return this.pointer > 0
  }

  public next() {
    let transition: [number, number]

    if (this.stepsMapState[this.pointer].state) {
      this.stepsMapState[this.pointer].state = false
      transition = this.stepsMapState[this.pointer].transition
    } else {
      this.pointer++
      this.stepsMapState[this.pointer].state = false
      transition = this.stepsMapState[this.pointer].transition
    }

    return transition
  }

  public prev() {
    let transition: [number, number]

    if (!this.stepsMapState[this.pointer].state) {
      this.stepsMapState[this.pointer].state = true
      transition = this.stepsMapState[this.pointer].transition
    } else {
      this.pointer--
      this.stepsMapState[this.pointer].state = true
      transition = this.stepsMapState[this.pointer].transition
    }

    return transition
  }

  public logStep() {
    const stepLog = logStep(this.stepsMapState, this.pointer)

    return stepLog
  }
}

const logStep = (stepsMapState: StepsMapState, stepNumber: number) => {
  const log = Object.entries(stepsMapState).map(
    ([step, { state, transition }]) => {
      return { transition, state, mark: stepNumber === Number(step) }
    },
  )

  return log
}
