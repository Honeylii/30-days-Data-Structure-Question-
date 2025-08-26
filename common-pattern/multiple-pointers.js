// Creating a pointer or value that correspond to a position or index , and move towards the beginning, end and middle
// based on a certain condition
const multiplePointer = (arg) => {
  for (let i = 0; i < arg.length; i++) {
    for (let j = i + 1; j < arg.length; j++) {
      if (arg[i] + arg[j] == 0) return [arg[i], arg[j]];
    }
  }
};

const multiplePointerTwo = (arg) => {
  let left = 0;
  let right = arg.length - 1;

  while (left < right) {
    const sum = arg[left] + arg[right];
    if (sum === 0) {
      return [arg[left], arg[right]];
    } else if (sum >= 1) {
      right = right - 1;
    } else left = left + 1;
  }
};

const result = multiplePointerTwo([-3, -2, -1, 0, 1, 8]);
console.log(result);

// Count Unique values - find the unique in an array.

const countUniqueValues = (arr) => {
  let unique = 0;
  let left = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (left !== arr[i]) {
      unique++;

      left = arr[i];
    } else {
    }
  }
  return unique + 1;
};

const countUnique = (arr) => {
  const i = 0;

  for (let i = 0; i < arr.length; i++) {}
};

const counting = countUniqueValues([1, 1, 2, 3, 3, 4, 4, 4, 4, 5]);
console.log(counting);

var checkDivisibility = function (n) {
  //convert to string
  const toString = n.toString();
  let product = 1;
  let sum = 0;
  for (let i = 0; i < toString.length; i++) {
    product *= +toString[i];
  }

  for (let i = 0; i < toString.length; i++) {
    sum += +toString[i];
  }

  console.log(n % sum);
  console.log(n % product);
  if (n % product < 0 && n % sum < 0) {
    return true;
  }
  return false;
};

console.log(checkDivisibility(99));
console.log(checkDivisibility(23));
