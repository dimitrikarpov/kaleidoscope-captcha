const fs = require("fs").promises
const path = require("path")
const sharp = require("sharp")

const imagesChunksCoordinates = {
  0: [0, 0],
  1: [150, 0],
  2: [300, 0],
  3: [450, 0],
  //
  4: [0, 150],
  5: [150, 150],
  6: [300, 150],
  7: [450, 150],
  //
  8: [0, 300],
  9: [150, 300],
  10: [300, 300],
  11: [450, 300],
  //
  12: [0, 450],
  13: [150, 450],
  14: [300, 450],
  15: [450, 450],
}

async function removeAllFilesAsync(directory) {
  const files = await fs.readdir(directory)

  for (const file of files) {
    const filePath = path.join(directory, file)
    await fs.unlink(filePath)
  }
}

async function cropImage(left, top, fromFileName, toFileName) {
  try {
    await sharp(fromFileName)
      .extract({ width: 150, height: 150, left, top })
      .toFile(`./puzzle/${toFileName}.jpg`)
  } catch (error) {
    console.log(error)
  }
}

async function createCanvas() {
  await sharp({
    create: {
      width: 600,
      height: 600,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  }).toFile(`./puzzle/canvas.jpg`)
}

async function createPuzzleImage(sourceImagePath, puzzleChunksOrder, uuid) {
  await removeAllFilesAsync("./puzzle")
  await createCanvas()

  for (const index in imagesChunksCoordinates) {
    const [left, top] = imagesChunksCoordinates[index]
    await cropImage(left, top, sourceImagePath, index)
  }

  let images = []
  let index = 0
  for (const puzzleChunkNumber of puzzleChunksOrder) {
    const input = `./puzzle/${puzzleChunkNumber}.jpg`
    const [left, top] = imagesChunksCoordinates[index]

    images.push({ input, left, top })

    index += 1
  }

  await sharp(`./puzzle/canvas.jpg`)
    .composite(images)
    .toFile(`./puzzle/${uuid}.jpg`)
}

module.exports = { createPuzzleImage }
