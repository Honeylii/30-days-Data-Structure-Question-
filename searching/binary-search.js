// Rather than eliminating a single element at a time , We can eliminate half of the element at once. But it can only be possible on a sorted array
// Similar to divide and conquer

const divideAndConquer = (arg, num) => {
  if (arg.length < 0) return;

  let start = 0;
  let end = arg.length - 1;

  //   [1, 2, 3, 5, 6, 8, 12, 14, 16, 18, 20, 22, 23, 24, 25, 26]

  while (start <= end) {
    const middle = Math.floor((start + end) / 2);
    console.log(arg[middle]);

    if (arg[middle] > num) {
      end = middle - 1;
    } else if (arg[middle] < num) {
      start = middle + 1;
    } else {
      return arg[middle];
    }
  }

  return "Not found";
};

const binarySearch = divideAndConquer([
  1, 2, 3, 5, 6, 8, 12, 14, 16, 18, 20, 22, 23, 24, 25, 26,
]);

console.log(binarySearch);

// String Search
// Given two different strings , a longer string that contains n number of character , then a second string to check is the first string contain the exact sequence of strings in the second

const sequenceCount = (long, short) => {
  let count = 0;
  let i = 0;

  console.log(long);
  console.log(short);

  for (let j = 0; j < long.length; j++) {
    console.log(long[j]);
    if (long[j] === short[i]) {
      console.log(short[i]);

      if (i === short.length - 1) {
        i = 0;
        count++;
      } else i++;
    } else i = 0;
  }

  return count > 0 ? count : -1;
};

const sequencial = sequenceCount("makingwavewavwav", "wav");
const sequenceialTwo = sequenceCount("lorie ol d lol", "lol");
console.log(sequencial, sequenceialTwo);
