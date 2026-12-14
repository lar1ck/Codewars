function findUnique(numbers) {
  let num = numbers[0];
  numbers.sort((a, b) => a - b);
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== (numbers[i + 1] ?? undefined)) return (num = numbers[i]);
    i++;
  }
  return num;
}

console.log(findUnique([1, 8, 4, 4, 6, 1, 8]));
console.log(findUnique([1234567]));
console.log(findUnique([1, 4, 4, 5, 5, 3, 3, 2, 2]));
console.log(findUnique([2, 2, 5, 5, 4, 3, 3, 1, 1]));
console.log(findUnique([3, 5, 5, 4, 4, 3, 2, 2, 9]));

/*

list always odd

*/
