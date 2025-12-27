function intersectionArr (arr1, arr2){
// const array1 = new Set(arr1);
// const array2 = new Set(arr2);

// const result = array1.intersection(array2);
// console.log(result);

// return result;

const result = arr1.filter((item) => arr2.includes(item));
return result;


}

console.log(intersectionArr([3, 2, 3, 1], [6, 2, 1]));