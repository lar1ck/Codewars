function solution(str) {
  let newArr = [];
  for (let i = 0; i < str.length; i++) {
    newArr.push(str[i] + (str[i + 1] !== undefined ? str[i + 1] : "_"));
    i++;
  }
  return newArr;
}

console.log(solution("abcdefg"));  // ["ab", "cd", "ef", "g_"]
