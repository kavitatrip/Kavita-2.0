// for palindrome check, we can compare original with reverse that string
// while using for loop, iterate the char from end to start

function palindrome(str){
    let revStr = '';
    for(let i = str.length - 1; i >= 0; i--){
        revStr = revStr + str[i];
    }
    if(revStr === str) {
        return true;
    }
    return false;
}
console.log(palindrome('Kavita'),  ('jjfh').split('').reverse().join(''));

