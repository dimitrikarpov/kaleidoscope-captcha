const express = require("express")
const fs = require("fs")
const path = require("path")
const cors = require("cors")
const { createPuzzleData } = require("./algo")
const { createPuzzleImage } = require("./img")
const { getRandomImage } = require("./getRandomImage")
const { randomUUID } = require("crypto")

const app = express()
const port = 3001

app.use(cors())
app.use(express.json())

const puzzles = new Map()

app.get("/", async (req, res) => {
  if (!fs.existsSync("./puzzle/")) {
    fs.mkdirSync("./puzzle/")
  }

  const uuid = randomUUID()

  const { imagesChunksOrder, task, validStep } = createPuzzleData()
  puzzles.set(uuid, validStep)

  console.log(uuid, validStep)

  await createPuzzleImage(getRandomImage(), imagesChunksOrder, uuid)

  image = fs.readFileSync(path.join("./puzzle/", `${uuid}.jpg`), "base64")

  res.json({ task, image, uuid })
})

app.post("/", async (req, res) => {
  const data = req.body

  if (
    !"uuid" in data ||
    !"value" in data ||
    typeof data.uuid !== "string" ||
    typeof data.value !== "number"
  ) {
    res.json({ completed: false })
    return
  }

  const storedValue = puzzles.get(data.uuid)

  if (storedValue !== data.value - 1) {
    res.json({ completed: false })
    return
  }

  res.json({ completed: true })
})

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`)
})
