const fs = require("fs")
const path = require("path")

const directoryPath = "./images"

const getRandomImage = () => {
  const files = fs.readdirSync(directoryPath)

  const randomIndex = Math.floor(Math.random() * files.length)
  const randomImage = files[randomIndex]

  return path.join(directoryPath, randomImage)
}

module.exports = { getRandomImage }
