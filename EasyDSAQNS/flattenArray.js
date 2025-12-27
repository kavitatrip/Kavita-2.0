function flattenArray (arr) {
  let resultArr = [];
  for(let i = 0; i < arr.length; i++){
    if(Array.isArray(arr[i])){
      const flatArr = flattenArray(arr[i]);
      for(let j = 0; j < flatArr.length; j++){
        resultArr.push(flatArr[j]);
        // console.log(flatArr[j]);
      }
    } else 
       resultArr.push(arr[i]);
  }
  return resultArr;
}

console.log(flattenArray([1, 2, 4, [3, 5, [9,2]]]));

//“When I find a nested array, I flatten it first,
// then take all those flattened values and push them into my main result.”