// function nthSmallest(arrays, n) {
//   let oneArr = arrays.flat(Infinity).sort((a, b) => a - b);
//   return oneArr[n-1];
// }

// // console.log(nthSmallest([[2, 4, 6, 8, 10, 12]], 5));
// // console.log(nthSmallest([[2, 2, 2, 2, 2]], 3));
// // console.log(nthSmallest([[2, 8, 12], [4, 6, 10]], 5));
// // console.log(nthSmallest([[1, 5], [2], [4, 8, 9]], 4));
// // console.log(nthSmallest([[1], [2], [3], [4], [5, 6, 7, 8], [9], [10]], 7));

/*
My initil thought was to flatten the array that I would get, but it only works on one nested array, if you are given multiple independent arrays you have no way to get the Nth number that is required.

Plan:
I am giong to use the rest operator to put everythhing into one array; Then I will splice the last index and it will remove it from the original array before I sort it and get the Nth smallest number
*/

function nthSmallest(...arrays) {
  let oneArray = [...arrays].flat(Infinity);
  let nThNum = oneArray.splice(oneArray.length - 1, 1)[0];
  return oneArray.sort((a, b) => a - b)[nThNum - 1];
}

console.log(nthSmallest([[2, 4, 6, 8, 10, 12]], 5));
console.log(nthSmallest([[2, 2, 2, 2, 2]], 3));
console.log(nthSmallest([[2, 8, 12], [4, 6, 10]], 5));
console.log(nthSmallest([[1, 5], [2], [4, 8, 9]], 4));
console.log(nthSmallest([[1], [2], [3], [4], [5, 6, 7, 8], [9], [10]], 7));