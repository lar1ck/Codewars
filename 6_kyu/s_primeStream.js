function solve(a, b) {
  let consePrime = "23";

  for (let number = 5; consePrime.length <= a + b; number +=2) {
    if (isPrime(number)) {
      consePrime += number;
    }
  }
  return consePrime.slice(a, a + b);
}

// console.log(solve(2, 2));
// console.log(solve(10, 3));
// console.log(solve(20, 9));
// console.log(solve(30, 12));
// console.log(solve(40, 8));
// console.log(solve(50, 6));
// console.log(solve(10000, 5));
// console.log(solve(20000, 5));

function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2 || num === 3) return true;

  if (num % 2 === 0 || num % 3 === 0) return false;
  let sqrt = Math.sqrt(num);
  for (let i = 5; i <= sqrt; i += 6) {
    if (num % i === 0 || num % (i+2) === 0) return false;
  }
  return true;
}

// for(let i = 0; i<100; i++){
//   console.log(`${i} is ${isPrime(i)? "prime":"not prime"}`)
// }
