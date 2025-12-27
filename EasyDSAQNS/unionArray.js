let arr1 = [1, 2, 3, 4, 5];
let arr2 = [4, 5, 6, 7,3];

// let newArr = [...new Set([...arr1, ...arr2])];
// console.log(newArr);

let newArr = arr1.concat(arr2.filter((item => !arr1.includes(item))));
console.log(newArr);

let x = 'kavitttt';
console.log([...new Set(x)]);
