function distributeGifts(wishes) {
  for (let i = 0; i < wishes.length; i++) {
    let factor = wishes[i] > 1 ? wishes[i] - 1 : 1;

    while (wishes[i] % factor !== 0 && factor > 0) {
      --factor;
    }

    if (factor == 1) {
      continue;
    } else {
      wishes[i] = factor;
    }
  }
  console.log(wishes);
  return wishes.reduce((prev, current) => prev + current);
}
console.log(distributeGifts([1, 11, 22, 33]));
