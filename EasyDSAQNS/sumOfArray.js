function sumArray(arr) {
  const result = arr.reduce((acc, cum) => acc + cum)
};

console.log(sumArray([8, 3, 1]));

function sumN(n) {
  // your solution here
  const sum = n * (n + 1) / 2;
  return sum;
};

console.log(sumN(2));