const search = (array, num) => {
  let min = 0;
  let max = array.length - 1;

  while (min <= max) {
    console.log(min);
    console.log(max);
    const middle = Math.floor((min + max) / 2);
    console.log(Math.floor((min + max) / 2));
    console.log(middle);
    const currentElement = array[middle];

    if (array[middle] < num) {
      min = middle + 1;
    } else if (array[middle] > num) {
      min = middle - 1;
    } else {
      return currentElement;
    }
  }
};

const searchResult = search(
  [1, 3, 4, 5, 7, 9, 10, 12, 13, 16, 17, 20, 27, 39, 48, 49],
  20
);
console.log(searchResult);
