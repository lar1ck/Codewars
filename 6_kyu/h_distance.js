function hammingDistance(a, b) {
  let pad = a > b || a === b ? a.toString(2).length : b.toString(2).length;

  let arrA = a.toString(2).padStart(pad, "0").split("");
  let arrB = b.toString(2).padStart(pad, "0").split("");
  let count = 0;

  for (let i = 0; i < arrA.length; i++) {
    if (arrA[i] - (arrB[i] ?? undefined) !== 0) {
      count++;
    }
  }
  return count;
}

console.log(hammingDistance(25, 87));
console.log(hammingDistance(256, 302));
console.log(hammingDistance(543, 634));
console.log(hammingDistance(34013, 702));
console.log(hammingDistance(2 ** 31 - 1, 0));
console.log(hammingDistance(12345, 12345));

/*

will take the two numbers
split them
add the longest one to the object with false values
add the shortes one after

add both with a logical operator ??

*/
