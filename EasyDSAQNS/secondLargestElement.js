// for second largest, 
// we have to initialise two nbr, maxNum and secondMax
// we can initialise maxNum = -Infinity, secondNum = -Infinity

function secondLargestElement(arr){
    let maxNum = -Infinity;
    let secMaxNum = -Infinity;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > maxNum){
            secMaxNum = maxNum; // oldMax should be updaed first to secondMax
            maxNum = arr[i];
        }
        //here we are again checking to update secMax
        //we are not dealing with the first max, we are only checking if there is any possibility to update the secondmax 
        else if(arr[i] > secMaxNum && arr[i] < maxNum){
            secMaxNum = arr[i];
        }
    }
    return secMaxNum;
};

console.log(secondLargestElement([10, 8, 9, 11, 9]));

let arr = [-2, -3, 0, 4, -9];
console.log(arr.sort((a , b) => a - b));

function findSmallest(arr) {
  // your solution here
  arr = arr.sort((a, b) => a - b);
  let smallest = null;
  if (arr.length > 0) {
    for (let i = 0; i < arr.length; i++) {
      smallest = arr[0];
    };
    return smallest;
  } else return null;
}
console.log(findSmallest([]));