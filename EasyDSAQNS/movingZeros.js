var moveZeroes = function (nums) {
  let x = 0; //pointer to track

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[x] = nums[i];
      x++;
    }
  }
  for (let i = x; i < nums.length; i++) {
    nums[i] = 0;
  }
  return nums;
};

console.log(moveZeroes([2, 0, 4, 3, 0, 1]));

//Easy method

let inputArr = [3, 3, 0, 7, 0, 3, 0, 2, 1];

const zeros = inputArr.filter((num) => num === 0);
const nonZeros = inputArr.filter((num) => num !== 0);

const result = [...nonZeros, ...zeros];
console.log(result);

// Promise.resolve(1)
//  .then(x => x + 1)
//  .then(x => { throw x })
//  .catch(x => x + 10)
//  .then(x => console.log(x))
