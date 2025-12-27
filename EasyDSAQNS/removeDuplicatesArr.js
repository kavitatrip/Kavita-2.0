// function removeDuplicatesArr (arr) {
//     let resultArr = [];
//     arr = arr.sort();

//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] !== arr[i + 1]){
//             resultArr.push(arr[i]);
//         }
//     };
//     return resultArr;
// }

// console.log(removeDuplicatesArr([2, 3, 7, 3, 1, 2]));

function removeDuplicatesArr (arr) {
    // Sort first so duplicates are adjacent, then use reduce to build unique array
    arr = arr.sort();

    const resultArr = arr.reduce((acc, curr) => {
        if (acc.length === 0 || acc[acc.length - 1] !== curr) {
            acc.push(curr);
        }
        return acc;
    }, []);

    return resultArr;
}

console.log(removeDuplicatesArr([4, 3, 4, 2, 4, 6]))


