// find
const getUserById = (array, num) => {
  if (num > array.length - 1) {
    return undefined
  }
  const person = array.find((arr) => arr.id === num);
  console.log(person)
};

// findIndex
const getIndexOfApple = (fruit) => {
  const apple = { name: "apple" }
  const check = fruit.findIndex((fruits) => fruits.name = fruit)
  if (check !== apple) {
    return -1
  } else {
    return array.findIndex(fruit[check])
  }
};

// reduce
const getSquaredTotal = (array) => {
  const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue ** 2, 0)
  return sum
};

// every
const hasOnlyEvenNumbers = (array) => {
  const isEven = (currentValue) => currentValue % 2;
  return array.every(isEven)
};

// some
const anyGreaterThan10 = (array) => {
  const bigger10 = (element) => element > 10;
  return array.some(bigger10)
};

// Use your judgement to decide which array method to use!
const roundAll = (array) => {
  const rounded = array.map((x) => Math.round(x));
  return rounded
};

const onlyStrings = (array) => {
  const strings = array.filter((arr) => typeof arr === "string")
  return strings
};

const stringsToLength = (array) => {
  const newArray = []
  array.forEach((word) => newArray.push(word.length))
  return newArray
};

const totalGreaterThanGiven = (array, num) => {
  const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
  if (sum > num) {
    return true
  } else {
    return false
  }
};

const numberOfLongWords = (array) => {
  const words = array.filter((word) => word.length > 4)
  if (words.length > 0) {
    return words.length
  } else {
    return 0
  }
};

const numberOfCharacters = (array) => {

};

const removeJerkFromCompany = (array) => {
  const jerk = array.findIndex((jerky) => jerky.personality === "jerk")
  const jerkNames = array.map((names) => names.pop(jerk))
  return jerkNames
};

const chosenCoordinates = (array, num) => {
  const sum = array.map(arr => arr.reduce((acc, curr) => acc + curr, 0))
  const coord = sum.findIndex((coords) => coords = num)
  if (sum === num) {
    return array[coord]
  } else {
    return undefined
  }
};

// Sorting Functions
const sortWords = (array) => {
  const sorted = array.toSort()
  return sorted
};

const sortNumbers = (array) => {
  const sorted = array.sort((a, b) => a - b)
  return sorted
};

const sortNumbersBetter = (array, iffy) => {
  const sorted = array.toSort((a, b) => a - b)
  const revevse = sorted.revevse()
  if (iffy === true) {
    return revevse
  } else {
    return sorted
  }
};

const sortUsersByOrder = (array) => {
  const sorted = array.toSort((a, b) => a.order - b.order)
  return sorted
};

const sortUsersByName = (array) => {
  const sorted = array.toSort((arr) => arr.name)
  return sorted
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
