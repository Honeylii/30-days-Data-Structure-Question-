//This pattern involves creating a window which can either be an array or number from one position to the other
const slidingWindow = (arg, len) => {
  for (let i = 0; i < arg.length; i++) {}
};

const result = slidingWindow("hellothere");

// Write a function called maxSubArraySum which accept an array of integers and a number called n. The function ahould cal-
// culate the max sun of n consectutive element in the array ([], 2)

// Note : You need to consider the length of the longest additional number

const slidingWindowTwo = (arrArg, arrNum) => {
  let maxSum = 0;
  let tempSum = 0;
  if (arrArg.length < arrNum) return "array is short";

  for (let i = 0; i < arrNum; i++) {
    maxSum += arrArg[i];
  }

  tempSum = maxSum;
  for (let i = arrNum; i < arrArg.length; i++) {
    tempSum = tempSum - arrArg[i - arrNum] + arrArg[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  return maxSum;
};

const resultTwo = slidingWindowTwo([1, 2, 4, 5, 5, 6, 7, 1, 3, 4], 2);
console.log(resultTwo);

// Find the longest string of unique character "hellothere"

const longestString = (str) => {
  if (str.length < 0) return "string is lesser than zero ";

  // The expensive -v
};
