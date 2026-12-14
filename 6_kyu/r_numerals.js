function solution(romanS) {
  let numerals = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let fNumber = 0;

  for (let i = 0; i < romanS.length; i++) {
    console.log(romanS[i]);
    if (numerals[romanS[i]] >= numerals[romanS[i + 1]] || 0) {
      fNumber += numerals[romanS[i]] + numerals[romanS[i + 1]] || 0;
    } else {
      fNumber += numerals[romanS[i + 1]] || 0 - numerals[romanS[i]];
    }
    i++;
  }

  //   console.log(numerals["X"] - numerals["I"]);
  //   console.log(numerals["X"]);
  //   console.log(numerals["I"]);

  //   for (let i = 0; i < romanStrings.length; i++) {
  //     // console.log(numerals[romanStrings[i]]);

  //     fNumber +=
  //       numerals[romanStrings[i]] >= numerals[romanStrings[i + 1]] || 0
  //         ? numerals[romanStrings[i]] + numerals[romanStrings[i + 1]] || 0
  //         : numerals[romanStrings[i + 1]] || 0 - numerals[romanStrings[i]];

  //     // i++;
  //   }

  //   console.log(numerals["X"]);

  return fNumber;
}

console.log(solution("XXX"));
