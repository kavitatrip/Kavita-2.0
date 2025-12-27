function alternateElements(arr) {
    let index = 0;
    let result = [];

    for(let i = 0; i < arr.length; i++){
        if(i % 2 === 0 ){
            result.push(arr[i]);
        } 
    }
    result.reverse();// iterate alternate elements & reverse the sequence 

    for(let i = 0; i < arr.length; i++){
        if(i % 2 === 0){
            arr[i] = result[index]; // then again remaining elements into the place
            index++;
        }
    }
    return arr;
}

console.log(alternateElements([3, 1, 5, 2, 7]));