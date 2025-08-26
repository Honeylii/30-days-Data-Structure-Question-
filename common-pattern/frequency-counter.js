const arrOne = [1, 2, 3];
const arrTwo = [2, 1, 9];

//

const frequencyCounter = (argOne, argTwo) => {
  const frequencyCounter1 = {};
  const frequencyCounter2 = {};

  //slice architecture , Docker

  for (val of argOne) {
    console.log(val);
    frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1;
  }

  console.log(frequencyCounter1);
  for (value of argTwo) {
    frequencyCounter2[value] = frequencyCounter2[value] || 0 + 1;
  }
  console.log(frequencyCounter2);

  for (key in frequencyCounter1) {
    if (!(key in frequencyCounter2)) {
      return false;
    }

    if (frequencyCounter1[key] !== frequencyCounter2[key]) {
      return false;
    }
  }
};

const counter = frequencyCounter(arrOne, arrTwo);

console.log(counter);

// Way to solve the question -
// {check current index of the multiplied value if the first Array on the second array}

for (let i = 0; i < arrOne.length; i++) {
  // check if the length of the array is the same
}

// Write a function isAnagram(str1, str2) that checks if two strings are anagrams but also accounts for case insensitivity and ignores spaces and punctuation.
const isAnagram = (str1, str2) => {
  const trimStr1 = str1.replace(/\s/g, "").replace(/^w/g, "");

  const trimStr2 = str2.replace(/\s/g, "").replace(/^w/g, "");

  if (trimStr1.length !== trimStr2.length) return false;

  const loop = {};
  const loop2 = {};

  for (val of trimStr1) {
    loop[val] ? (loop[val] += 1) : (loop[val] = 1);
  }

  for (val of trimStr2) {
    loop2[val] ? (loop2[val] += 1) : (loop2[val] = 1);
  }

  // for (strTwo of trimStr2) {
  //   if (!loop[strTwo]) {
  //     return false;
  //   } else loop[strTwo] -= 1;
  // }

  console.log(loop2);
  console.log(loop);

  for (key in loop) {
    console.log(key in loop2);
    if (!(key in loop2)) {
      console.log(false);
    }
    if (loop[key] !== loop2[key]) {
      return false;
    }
  }

  return true;
};

const isAnagramTwo = (str1, str2) => {
  const trimStr1 = str1.replace(/\s/g, "").replace(/[^w]/g, "");

  const trimStr2 = str2.replace(/\s/g, "").replace(/[^w]/g, "");

  if (trimStr1.length !== trimStr2.length) return false;

  for (let i = 0; i < trimStr1.length; i++) {
    const currentIndex = trimStr2.indexOf(trimStr1[i]);
    console.log(currentIndex);
    if (currentIndex === -1) return false;
    trimStr2.slice(currentIndex, 1);
    console.log(trimStr2.slice(currentIndex, 1));
  }
  return true;
};

const result = isAnagram("ion", "ipn");
console.log(result);

//Question2 : Given an array, return the element that appears most frequently. If there's a tie, return the one that appears first.

const mostFrequent = (arg) => {
  if (!arg) return false;

  const loop = {};

  for (val of arg) {
    loop[val] ? (loop[val] += 1) : (loop[val] = 1);
  }

  let highest = 0;
  let maxCout;

  for (val in loop) {
    if (loop[val] > highest) {
      highest = loop[val];
      maxCout = val;
    }
  }

  return maxCout;
};

const resultMostFrequent = mostFrequent("themostoofthing");

console.log(resultMostFrequent);
