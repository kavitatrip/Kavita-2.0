function removeDuplicatesStr(str) {
  let resultStr = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    let repeatChars = false;

    for (let j = 0; j < resultStr.length; j++) {
      if (resultStr[j] === char) {
        repeatChars = true;
        break;
      }
    }
    if (!repeatChars) {
      resultStr = resultStr + char;
    }
  }
  return resultStr;
}

console.log(removeDuplicatesStr("kavitaxyzz"));

function findUnique(str) {
  let strArr = str.split('');
  let unique = [];
  for(let i = 0; i < strArr.length; i++){
    if(!unique.includes(strArr[i])){
      unique.push(strArr[i]);
    }
  }
  return unique.join('');
}
console.log(findUnique('avitakakakakaka'));



function reverseWords(str){
  let result = str.split(' ').map((char) => char.split('').reverse().join('')).join(' ');
  return result;
}

console.log(reverseWords('Kavita is best'));




//"kavita"
//remove duplicate "k a v i t a"
//{"k": 1, "a": 2, "v": 1, "t": 1}
