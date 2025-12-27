function charCount (str) {
    let count = {};

    for(let i = 0; i < str.length; i++){
        if(count[str[i]]) {
          count[str[i]]++;
        } else count[str[i]] = 1;
    }
    // for(let key in count){
    //    if(count[key] > 1){
    //         console.log(key, count[key]);
    //    }
    // }
    return count;  
}

console.log(charCount('Kavita'));

function countNum(arr) {
  let count = {};

  for(let i = 0; i < arr.length; i++){
      if(count[arr[i]]){
        count[arr[i]]++;
      } else count[arr[i]] = 1;
  }
  for(let key in count){
    if(count[key] > 1){
      return count;
    }
  }
  return count;
}
console.log(countNum([3, 4, 5, 4, 9, 3]))