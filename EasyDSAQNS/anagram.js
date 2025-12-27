function anagramFunc(str1, str2) {
  let str1arr = str1.split("");
  let str2arr = str2.split("");

  if (str1arr.sort().join() === str2arr.sort().join()) {
    return true;
  }
  return false;
};

console.log(anagramFunc("nama", "aman"));