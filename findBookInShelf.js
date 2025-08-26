const books = ["hello", "micheal"];

for (let book in books) {
  if (book == 1) console.log("seen");
  console.log(book);
}

for (let i = 0; i <= books.length; i++) {
  console.log(books[i]);
}
const n = books.length;
console.log(n);
console.log(books, n);

class ArrayObject {
  constructor() {
    this.lenght = 0;
    this.object = {};
  }

  get(value) {
    return this.object[value];
  }

  addToRight(value) {
    this.lenght++;
    return (this.object[this.lenght] = value);
  }

  addToLeft(value) {
    const currentObj = { ...this.object }; //1
    this.lenght++; // O(1)
    for (let i = 1; i < this.lenght; i++) {
      //O(n)
      this.object[i + 1] = currentObj[i];
    }
    this.object[1] = value;
  }
}

const arr = new ArrayObject();
arr.addToRight(10);
arr.addToRight(20);
console.log(arr.object);

for (const key in arr.object) {
  console.log(key);
}

arr.addToLeft(30);
console.log(arr.object);

arr.addToLeft(40);
console.log(arr.object);

arr.addToLeft(50);
arr.addToLeft(60);

console.log(arr.object);

console.log(arr.get(1));
console.log(arr.get(2));
console.log(arr.get(3));
console.log(arr.get(4));
console.log(arr.get(5));
console.log(arr.get(6));
const t1 = performance.now();

const t2 = performance.now();
console.log(`Execution time: ${t2 - t1} milliseconds`);

const charCount = (str) => {
  const count = {};
  for (let i = 0; i < str.length; i++) {
    const char = str[i].toLowerCase();
    console.log(char);

    if (count[char] > 0) {
      count[char]++;
    } else {
      count[char] = 1;
    }
  }
  return count;
};

console.log(charCount("Thisfdfhjfjhahjhjh099e88iiiii"));

// loop though the string  O(n)
//create a counter that counts the number of times a character appears but at 0 at the beginning 0(1)
//preform another loop inside the object O(n) * O(n) n
// increment the counter based on how many of the similar characters are in the string
// check if the object has the same character
// if it does increment the counter
// else add the character to the object and set it to 1
// check if the object has the same character
//

//
// do

const ArrayOne = [2, 3, 1];
const ArrayTwo = [4, 1, 9];

console.log(ArrayOne.splice(1));

//first array and i will use loop over it

for (const index of ArrayOne) {
  console.log(index);
  // then a nexted loop that checks the upper looped index on the second array.
  if (ArrayTwo.includes(index * index) == false) {
    // if one of the array does not match , return false
    console.log(false);
  }
}

// index of the sqaure of arrayOne does not equals -1 the return true

const result = function same(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;

  for (const num of arr1) {
    const currentIndex = arr2.indexOf[arr1[num] ** 2];

    if (currentIndex === -1) {
      return false;
    }
    console.log(arr2);

    arr2.splice(currentIndex, 1);
  }
  return true;
};

const arrOne = [2, 3, 1];
const arrTwo = [4, 1, 9];

console.log(result(arrOne, arrTwo));

function same(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;

  const frequencyCounter1 = {};
  const frequencyCounter2 = {};

  //Eliminate repetition
  for (const val of arr1) {
    frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1;
  }

  console.log(frequencyCounter1);

  for (const val of arr2) {
    frequencyCounter2[val] = (frequencyCounter2[val] || 0) + 1;
  }
  console.log(frequencyCounter2);

  for (const key in frequencyCounter1) {
    console.log(!(key in frequencyCounter2));
    if (!(key ** 2 in frequencyCounter2)) {
      return false;
    }

    if (frequencyCounter2[key ** 2] !== frequencyCounter1[key]) {
      return false;
    }
  }
  return true;
}

console.log(same(arrOne, arrTwo));

// My solution
function anagrams(stringOne, stringTwo) {
  console.log(stringOne, stringTwo);
  console.log(stringOne.length === stringTwo.length);

  // check if the string in position 1 is also in position -1
  for (const index in stringOne) {
    console.log(index);
    console.log(stringOne[index], stringTwo[-index]);
    if (stringOne[index] !== stringTwo[-index]) {
      return false;
    }
    return true;
  }
}

// Refactor
function anagram(arr1, arr2) {
  // check if the length are correct
  if (arr1.length !== arr2.length) return false;

  // object to hold the first arrray and the the objectcn be check to know if the second array matches
  const obj = {};
  for (let i = 0; i < arr1.length; i++) {
    const letter = arr1[i];
    obj[letter] ? (obj[i] = -1) : (obj[letter] = 1);
  }
  // check the obj against
}

const stringAnagrams = anagrams("aza", "aza");
const aza = "aza";

console.log(aza[-0]);
console.log(anagrams("wisdom", "modsiw"));
console.log(stringAnagrams);

const checkSlice = [2, 6, 7, 4, 8];

console.log(checkSlice.slice(1, 4));
console.log(checkSlice);

const arrUpNumber = (n) => {
  let totals = 0;
  for (let i = 1; i <= n; i++) {
    totals += i;
    console.log(totals);
  }
  return totals;
};

const arrNumberTwo = (n) => {
  return (n * (n - 1)) / 2;
};

const valueCount = arrUpNumber(6);
const valueCountTwo = arrNumberTwo(6);
console.log(valueCount);
console.log(valueCountTwo);
