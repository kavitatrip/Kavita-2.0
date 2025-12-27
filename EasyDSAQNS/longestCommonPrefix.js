function longestCommonPrefix (strs){
    let prefix = '';

    for(let i = 0; i < strs[0].length; i++){
        let char = strs[0][i];
       for(let j = 1; j < strs.length; j++){
        if(char !== strs[j][i] || i >= strs[j].length){
            return prefix;
        }
       }
        prefix += char;
    }
   return prefix; 
};

console.log(longestCommonPrefix(["flower","flow","flowchart"]), '>>>');