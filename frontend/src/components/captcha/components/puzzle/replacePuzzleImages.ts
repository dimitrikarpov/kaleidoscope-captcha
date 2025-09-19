const imagesChunksCoordinates: Record<string, [number, number]> = {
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

export function replacePuzzleImages(
  source: number,
  destination: number,
  ctx: CanvasRenderingContext2D,
) {
  const [srcLeft, srcTop] = imagesChunksCoordinates[source]
  const [dstLeft, dstTop] = imagesChunksCoordinates[destination]

  const sourceImage = ctx.getImageData(srcLeft, srcTop, 150, 150)
  const destinationImage = ctx.getImageData(dstLeft, dstTop, 150, 150)

  ctx.putImageData(sourceImage, dstLeft, dstTop)
  ctx.putImageData(destinationImage, srcLeft, srcTop)
}
