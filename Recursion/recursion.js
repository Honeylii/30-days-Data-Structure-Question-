// Recursion is think of writing a algorithm in different way
//  1--- What is recursion and can it be used
//  2--- Understanding the Two essential component of recursion and how it can be used
//  3--- Visualize the call stack to better understand how it can be used to debug recursive functions
//  4--- Helper method recursion and pure recursion to solve more difficult problems

//  Recursion is a function that call itself
//  Two essential Part of a recursive function (1) The Base Case and  (2) Different Input
//  Different Input Case : Each time , you want to call a recursive function but with different input on call
//  Base Case : This is when to stop

const countDown = (num) => {
  if (num <= 0) {
    console.log("Your counting stops here");
    return num;
  }

  num--;
  console.log(num);
  countDown(num);
};

const counting = countDown(5);
console.log(counting);

const sumRange = (num) => {
  console.log(num);
  if (num === 1) return 1;
  return num + sumRange(num - 1);
  //   Creates a chain pattern : return 7 + sumRange(7-1) = 6 + sumRange(6-1) = 5 + sumRange(5-1)
  //                                   7 + 6 + 5 + 4 + 3 + 2 + 1
};

const range = sumRange(7);
console.log(range);

// Printing number from 1-N
const printingInput = (n) => {
  //If i set a variable , at ever recall of this variable the value reset
  // Need a value to increment, once the value equals N pring N

  let digit = 1;
  const helper = (arg) => {
    if (arg > n) return digit;
    console.log(arg);
    digit++;
    helper(digit);
  };

  helper(digit);
};

const input = printingInput(13);
console.log(input);

const printFromTo = (start, end) => {
  if (start === end) return start;
  console.log(start);
  return printFromTo(start + 1, end);
};

const startToEnd = printFromTo(1, 10);
console.log(startToEnd);

// CLASSIC RECURSIVE

const countingString = (arg) => {
  if (arg.length === 1) return arg;
  console.log(arg.slice(arg.length - 1));
  const newArg = arg.slice(0, arg.length - 1);
  console.log(newArg);
  return arg[arg.length - 1] + countingString(newArg);
};

const stringer = countingString("hello");
console.log(stringer);
