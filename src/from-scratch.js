// find
const getUserById = (array, num) => {

  const person = array.find((arr) => arr.id === num);
  return person
};

// findIndex
const getIndexOfApple = (fruit) => {
  const index = fruit.findIndex((apples) => apples.name === "apple")
  return index
};

// reduce
const getSquaredTotal = (array) => {
  const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue ** 2, 0)
  return sum
};

// every
const hasOnlyEvenNumbers = (array) => {
  if (array.length === 0) {
    return false
  }
  const isEven = (curr) => curr % 2 === 0;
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

const numberOfCharacters = (string) => {
  const array = string.split("")
  const repeat = {}
  array.forEach(letter => {
    repeat[letter] = (repeat[letter] || 0) + 1;
  });
  return repeat
};

const removeJerkFromCompany = (array) => {
  const jerk = array.findIndex((jerky) => jerky.personality === "jerk")
  if (jerk !== -1) {
    array.splice(jerk, 1);
  }
  return array;
};

const chosenCoordinates = (array, num) => {
  const sum = array.map(arr => arr.reduce((acc, curr) => acc + curr, 0))
  const coord = sum.findIndex((arr) => arr === num)
  return array[coord]
};

// Sorting Functions
const sortWords = (array) => {
  const sorted = array.toSorted()
  return sorted
};

const sortNumbers = (array) => {
  const sorted = array.toSorted((a, b) => a - b)
  return sorted
};

const sortNumbersBetter = (array, iffy) => {
  const sorted = array.toSorted((a, b) => a - b)
  if (iffy === true) {
    return sorted.reverse()
  } else {
    return sorted
  }
};

const sortUsersByOrder = (array) => {
  const sorted = array.toSorted((a, b) => a.order - b.order)
  return sorted
};

const sortUsersByName = (array) => {
  return [...array].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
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
