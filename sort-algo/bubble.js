// Sorting : Thisis a process of rearranging an item in a collection(e.g Array), so that those item are in some thing of order.

//Example : (1) Sorting the numbers in either accending or decending order (2) Sorting letters alphabetically (3)Sorting by date , year , amount and so on

//Goal: Implement Bubble Sort , Selection Sort, Insertion Sort, Understanding why it is importannt to learn simple sorting algorithm

const sorting = ["Steels", "Colt", "Data Structure", "Algorithm"].sort();
console.log(sorting);

// BUBBLE SORT : This deals with swapping of element position
const unSort = [10, 1000, 100, 14, 29, 30, 14, 18, 9, 37];

const bubbleSort = (arr) => {
  let start = 0;
  let current = 0;

  //   Try and see if you can reduce the number of comparison , because the last index could be the higest or the lower;
  // Here you wil want to reduce

  while (start < arr.length) {
    if (current > arr.length - 1) {
      start++;
      current = start;
    } else {
      if (arr[current] < arr[start]) {
        const temp = arr[start];

        console.log(arr);
        arr[start] = arr[current];
        arr[current] = temp;
      }

      console.log(arr[current], arr[start]);

      current++;
    }
  }

  return arr;
};

const bubble = bubbleSort(unSort);
console.log(bubble);

const usingForLoop = (arr) => {
  let swap = true;
  for (let i = 0; i < arr.length; i++) {
    swap = true;

    console.log(`Iteration ${arr[i]}:`);

    for (let j = i; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        swap = false;
      }
    }
    if (swap == true) break;
  }
  return arr;
};

const bubbleTwo = usingForLoop(unSort);
console.log(bubbleTwo);

// Skip if no swap

const rearrage = (list) => {
  let counter = 0;
  let first = 0;

  let swap = true;
  while (counter < list.length) {
    if (first == list.length - 1) {
      counter++;
      first = counter;
    }

    // [10, 1000, 100, 14, 29, 30, 14, 18, 9, 37]
    if (list[first] > list[first + 1]) {
      const temp = list[first];
      list[first] = list[first + 1];
      list[first + 1] = temp;

      first++;
      swap = false;
    }

    if (swap) break;
  }

  return list;
};

const re = rearrage(unSort);
console.log(re);

const bubbleThird = (arg) => {
  let swap;
  for (let i = 0; i < arg.length; i++) {
    let swap = false;
    for (let j = 0; j < arg.length - i - 1; j++) {
      console.log(arg, [arg[j], arg[j + 1]]);

      if (arg[j] > arg[j + 1]) {
        const change = arg[j];

        arg[j] = arg[j + 1];
        arg[j + 1] = change;
        swap = true;
      }
    }

    if (!swap) break;
  }

  return arg;
};

const thirdResult = bubbleThird([10, 1000, 14, 18, 9, 37]);
// 10 , 100, 37, 14, 29,30, 14, 18, 9,,37 1000,

console.log(thirdResult);
