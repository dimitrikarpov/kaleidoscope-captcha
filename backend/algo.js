const { getRandomNumber, getRandomNumberExcept } = require("./utils")

const SLIDER_STEPS = 28
const INITIAL_IMAGE_CHUNKS_ORDER = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
]

function moveRandomImageChunk(step, task) {
  const sourceIndex = getRandomNumber(0, INITIAL_IMAGE_CHUNKS_ORDER.length - 1)
  const destinationIndex = getRandomNumberExcept(
    0,
    INITIAL_IMAGE_CHUNKS_ORDER.length - 1,
    sourceIndex,
  )

  task[step] = [sourceIndex, destinationIndex]
}

function moveLeft(validStep, task) {
  let nextStep = validStep - 1

  while (nextStep > -1) {
    moveRandomImageChunk(nextStep, task)
    nextStep--
  }
}

function moveRight(validStep, task) {
  let nextStep = validStep + 2

  while (SLIDER_STEPS - 1 >= nextStep) {
    moveRandomImageChunk(nextStep, task)
    nextStep++
  }
}

function formatTaskToString(task) {
  const str = task.reduce((acc, item) => {
    return [...acc, item[0], item[1]]
  }, [])

  return str
}

function getPuzzleChunksOrder(validStep, task) {
  let imagesChunksOrder = [...INITIAL_IMAGE_CHUNKS_ORDER]

  for (let c = validStep; c >= 0; c--) {
    const [sourceIndex, destinationIndex] = task[c]
    const source = imagesChunksOrder[sourceIndex]
    const destination = imagesChunksOrder[destinationIndex]

    imagesChunksOrder[sourceIndex] = destination
    imagesChunksOrder[destinationIndex] = source
  }

  return imagesChunksOrder
}

function createPuzzleData() {
  const validStep = getRandomNumber(0, SLIDER_STEPS - 1)

  let task = Array.from({ length: SLIDER_STEPS }).map(() => [
    undefined,
    undefined,
  ])

  moveRandomImageChunk(validStep, task)

  moveLeft(validStep, task)

  const validStepMove = task[validStep]

  task[validStep + 1] = [validStepMove[1], validStepMove[0]]
  const newImagesOrder = getPuzzleChunksOrder(validStep, task)

  moveRight(validStep, task)

  return {
    imagesChunksOrder: newImagesOrder,
    task: formatTaskToString(task),
    validStep,
  }
}

module.exports = {
  createPuzzleData,
}
