// for fibonacci, the sequence should be like this 0, 1, 1, 2, 3, 5..
// so initialise an array [] to store
// for 0 and 1 we can display as it is 0, 1

function fibonacciSeries(n) {
  let arr = [];
  for(let i = 0; i < n; i++){
    if(i === 0){
      arr.push(0);
    } else if(i === 1){
      arr.push(1)
    } else {
      arr.push(arr[i - 2] + arr[i - 1])
    }
  }
  return arr;
}
console.log(fibonacciSeries(5));
