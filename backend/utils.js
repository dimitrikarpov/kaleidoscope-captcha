function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomNumberExcept(min, max, except) {
  let result = getRandomNumber(min, max)

  while (result === except) {
    result = getRandomNumber(min, max)
  }

  return result
}

// TODO: отрефакторить randomNumber({min: number, max: number, except?: number})

module.exports = {
  getRandomNumber,
  getRandomNumberExcept,
}
