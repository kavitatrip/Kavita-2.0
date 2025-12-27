//map function taking callback function, return an array.

function myMap(arr, callback) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    //value, index, array - value is array elements
    //i - index, arr - 
    result.push(callback(arr[i], i, arr));
  }

  return result;
}

const arr1 = [9, 3, 1];
console.log(
  myMap(arr1, (value, index) => {
    return value * 3;
  })
);


const input = [[1,2,3],[4,5,6],[7,8,9]];

const mapMatrix = (matrix) => {
    const value  = matrix[0].map((_, index) => matrix.map(row => row[index]));
    return value;
};
console.log(mapMatrix(input));


