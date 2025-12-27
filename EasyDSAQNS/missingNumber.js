function missingNumber (arr) {
    const sumArr = arr.reduce((acc, cum) => acc + cum, 0);
    const originalSum = arr.length * (arr.length + 1) / 2;

    console.log(sumArr, originalSum);
};

console.log(missingNumber([2, 3, 0, 1, 5]));