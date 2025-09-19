import type { StepsMap } from "../../../../types"

export function convertTaskToStepsMap(task: number[]) {
  const stepsMap: StepsMap = []

  for (let c = 0; c < task.length; c += 2) {
    const source = task[c]
    const destination = task[c + 1]
    stepsMap.push([source, destination])
  }

  return stepsMap
}
