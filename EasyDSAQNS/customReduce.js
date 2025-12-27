function reduceFun (arr, callback, initialValue) {
    let accumulator = initialValue;

    for(let i = 0; i < arr.length; i++){
        accumulator = callback(accumulator, arr[i], i, arr);
    }
    return accumulator;
};

const arr = [2, 1, 9];
console.log(reduceFun(arr, (acc, curr) => acc + curr, 0));