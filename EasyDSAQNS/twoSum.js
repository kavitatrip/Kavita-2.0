function twoSum(arr, target){
    let indices = [];

    for(let i = 0; i < arr.length; i++){
        for(let j = i + 1; j < arr.length; j++){
            if(arr[i] + arr[j] === target){
                indices.push(i, j)
            }
        }
    }
    return indices;
}
console.log(twoSum([4, 3, 9, 2], 5));


