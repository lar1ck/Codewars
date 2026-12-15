function solve(a, b) {
  let consePrime = "2";

  for (let number = 3; consePrime.length <= a + b; number++) {
    let isPrime = true;
    for (let divi = number - 1; divi > 1; divi--) {
      if (number % divi === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) consePrime += number;
  }
  return consePrime.slice(a, a + b);
}

console.log(solve(20000, 12));
