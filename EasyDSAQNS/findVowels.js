function findVowels (str){
    let count = 0;
    let vowles = 'aeiou';

    for(let i = 0; i < str.length; i++){
        if(vowles.includes(str[i])){
            count++;
        }
    }
    return count;
}

console.log(findVowels('kavitaoaua'));