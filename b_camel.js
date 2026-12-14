function solution(string) {
  let ourList = [...string];
  for (let i = 0; i < ourList.length; i++) {
    if (ourList[i].match(/[A-Z]/) !== null) {
      ourList.splice(i, 0, " ");
      i++;
    }
  }

  return ourList.join("");
}
console.log(solution("somethingNiceNice"));
