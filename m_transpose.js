function transpose(matrix) {
  let newArray = [];

  let arrayNum = matrix[0].length;
  while (arrayNum > 0) {
    newArray.push([]);
    arrayNum--;
  }

  for (let i = 0; i < matrix.length; i++) {

    //   console.log(matrix[i]);
    for(let y = 0; y < matrix[i].length; y++){
        newArray[y].push(matrix[i][y]);
        // console.log(matrix[i][y]);
    }
  }

  return newArray;
}

console.log(transpose([[1]]))
console.log(
  transpose([
    [1, 2, 3],
    [4, 5, 6],
  ]),
);

/*
assert.deepEqual(transpose([[1]]), [[1]]);
assert.deepEqual(transpose([[1,2,3],[4,5,6]]), [[1,4],[2,5],[3,6]]);
*/
