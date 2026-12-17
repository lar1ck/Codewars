function findMinNum(num) {
  let isNotFound = true;
  for (let i = 0; isNotFound; i++) {
    if (findNumDivisors(i) === num) return i;
  }
}

function findNumDivisors(num) {
  let count = 2;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) count++;
  }
  return count;
}

console.log(findMinNum(12));
