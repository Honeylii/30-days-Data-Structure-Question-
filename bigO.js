const arr1 = [1, 2, 3, 9];
const arr2 = [5, 8, 0, 7];

const hasCommonValues = (arg1, arg2) => {
  for (i in arg1) {
    // 0(n)
    for (j in arg2) {
      //0(n)
      if (i == j) return true;
    }
  }
  return false;
};

//0(a * b)

function checkForCommonValue(arr1, arr2) {
  //loop to the first array and covert it to an obj, making the values properties
  let obj = {};

  for (i in arr1) {
    if (!obj[arr1[i]]) {
      const ppt = arr1[i];
      obj[ppt] = true;
    }
  }

  for (i = 0; i < arr1.length; i++) {
    obj[arr1[1]] = true;
  }
}

class Player {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }

  imtroduction() {
    console.log(`I'm ${this.name} the ${this.type} in this game. From time to time will be here with you 
        waiting for the best time to beat the hell out of you`);
  }
}

class Wizard extends Player {
  constructor(name, type) {
    super(name, type);
  }
}

class ArrayFunction {
  constructor() {
    this.length = 0;
    this.obj = {};
  }

  get(value) {
    return this.obj[value];
  }

  add() {}
  pop(value) {}
}

const array = new ArrayFunction();

array.get();
