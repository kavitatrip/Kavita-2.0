function sumStrings (str) {
    const strArr = str.split('');
   const result = strArr.map((d) => Number(d)).reduce((acc, curr) => acc + curr, 0);
   return result;
}

console.log(sumStrings('1234566'));


let success = true;
const promise = new Promise((resolve, reject) => {
    if(success){
        resolve('Resolved successfully');
    } else {
        reject('Rejected');
    }
});
promise.then((message) => {
    console.log(message);
}).catch((err) => {console.log(err)});
