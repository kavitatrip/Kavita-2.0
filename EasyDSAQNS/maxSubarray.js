function maxSubArray(arr){
    let currentSum = arr[0];
    let maxSum = arr[0];
  
    for(let i = 1; i < arr.length; i++){
        currentSum = Math.max(currentSum + arr[i], arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
console.log(maxSubArray([5, -6, 3, 10]));