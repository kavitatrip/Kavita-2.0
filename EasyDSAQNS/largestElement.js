// for largest element in an array
// initialise with a max num, initialised with -Infinity as every possible integer is greater than this to compare
// we can initilaise with maxNum = arr[0] if array is not empty.

function largestElem(arr){
    let maxNum = -Infinity;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > maxNum){
            maxNum = arr[i];
        }
    } 
    return maxNum;
}

console.log(largestElem([3, 5, 40, 1, 9, 22, 40, 3]));

function uniqueElemm (arr) {

    let result = {};
    // let max = -Infinity;
    // let secMax = -Infinity;
    let uniques = [];
    // arr.sort();


    for(let i = 0; i < arr.length; i++){
        if(result[arr[i]]){
            result[arr[i]]++
        } else result[arr[i]] = 1
    }
    for(let key in result){
        if(result[key] === 1){
            console.log(result[key]);
            uniques.push(key)
        }
    }
    return uniques;
};

console.log(uniqueElemm([1, 3, 5, 1, 9,3]));