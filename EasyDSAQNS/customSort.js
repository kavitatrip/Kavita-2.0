
function customSort(arr) {
  //write your implementation here
  let char = [];
  let number = [];

  for (let i = 0; i < arr.length; i++){
    if (typeof arr[i] === 'string') {
      char.push(arr[i]);
    } else if (typeof arr[i] === 'number') {
      number.push(arr[i]);
    }
  };
  const result = char.sort().concat(number.sort());
  return result;
}

console.log(customSort(["g", "s", 5, 2, "c", "e", 6, 1, "a"]));