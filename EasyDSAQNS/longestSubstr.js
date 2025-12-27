//brute force

function lengthOfLongestSubstring(str){
    let maxLength = 0;

    for(let i = 0; i < str.length; i++){
        let set = new Set();
        
        for(let j = i; i < str.length; j++){
            if(set.has(str[j])){
                break;
            }
            set.add(str[j]);
        }
        maxLength = Math.max(maxLength, set.size);
    }
    return maxLength
}
console.log(lengthOfLongestSubstring('kavitz'));

// sliding window

function longestSubString(str){
    let maxLength = 0;
    let window = new Set();
    let leftIndex = 0;

    for(let rightIndex = 0; rightIndex < str.length; rightIndex++){
        let currentChar = str[rightIndex];
        if(!window.has(currentChar)){
            window.add(currentChar)
        } else {
            window.delete(str[leftIndex]);
            leftIndex++;
        }

        //checking max between maxlength and current substring length
        maxLength = Math.max(maxLength, rightIndex - leftIndex + 1)
    }
    return maxLength;
}
console.log(longestSubString('abcz'))