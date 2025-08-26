console.log(["apple", "banana", "cherry"].splice(0, 1));
console.log(["apple", "banana", "cherry"].slice(1));
const unSort = [5, 3, 4, 1, 2];
console.log(unSort.slice(0, 3));

// Still binary search : Using Recussion

const binarySearch = (arr, index) => {
  if (arr.length === 0) return -1;

  const search = (arr) => {
    if (arr.length === 1) {
      if (arr[0] === index) return arr[0];
      return -1;
    }

    const middle = Math.floor(arr.length / 2);
    console.log(arr);
    if (arr[middle] === index) return arr[middle];

    if (arr[middle] > index) return search(arr.slice(0, middle));

    if (arr[middle] < index) return search(arr.slice(middle));
  };

  return search(arr);
};

// recursive(arr);

const result = binarySearch([5, 7, 8, 9, 10, 12, 14, 16, 17, 18, 19], 5);

console.log(result);

// Binary Search Using While Loop
