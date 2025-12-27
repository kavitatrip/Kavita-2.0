let count = 0;
console.log(count++);
console.log(++count);
console.log(count);
console.log(NaN === NaN);
console.log(typeof null, typeof NULL);


let c = 2;
console.log(c++ + ++c); //2 + 4 = 5
console.log(c); //4

let d = 3;
console.log(++d + d++); //4 + 4 = 8
console.log(d); //5

let e = 0;
e = e++ + ++e;
console.log(e); // 0 + 2

let f = 5;
let g = f++ + ++f + f++; //5 + 7 + 7
console.log(g); //19
console.log(f); //8


const fetchPromise = fetch("https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json");
console.log("Hello");
fetchPromise.then((response) => {console.log(`Received response`);});
console.log("Started request…");

//Hello
//Started request
//Received response