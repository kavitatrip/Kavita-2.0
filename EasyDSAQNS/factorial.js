// function factorial(n){
// let result = 1;
//     for(let i = n; i > 0; i--){
//          result = n * factorial(n - i);
//     }
//     return result;
// }

// console.log(factorial(5));

function factorial (n) {
    let result = 1;
    for(let i = 1; i <= n; i++){ //5 
        result = result * i;
    }
    return result;
}

console.log(factorial(5));

//i = 1*1
//i = 1*2
//i = 2*3
//i = 6*4
//i = 24*5

