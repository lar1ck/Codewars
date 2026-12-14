function padIt(str, n) {
  let location = true;

  while (n > 0) {
    if (location === true) {
      str = "*" + str;
      location = false;
    } else {
      str = str + "*";
      location = true;
    }

    n--;
  }

  return str;
}

console.log(padIt("a", 1));
console.log(padIt("a", 2));
console.log(padIt("a", 3));
console.log(padIt("a", 4));
console.log(padIt("a", 5));
