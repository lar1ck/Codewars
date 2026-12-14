function lettersToNumbers(s) {
  let lowerCaseObj = {
    a: 1,
    b: 2,
    c: 3,
    d: 4,
    e: 5,
    f: 6,
    g: 7,
    h: 8,
    i: 9,
    j: 10,
    k: 11,
    l: 12,
    m: 13,
    n: 14,
    o: 15,
    p: 16,
    q: 17,
    r: 18,
    s: 19,
    t: 20,
    u: 21,
    v: 22,
    w: 23,
    x: 24,
    y: 25,
    z: 26,
  };

  let upperCaseObj = {
    A: 2,
    B: 4,
    C: 6,
    D: 8,
    E: 10,
    F: 12,
    G: 14,
    H: 16,
    I: 18,
    J: 20,
    K: 22,
    L: 24,
    M: 26,
    N: 28,
    O: 30,
    P: 32,
    Q: 34,
    R: 36,
    S: 38,
    T: 40,
    U: 42,
    V: 44,
    W: 46,
    X: 48,
    Y: 50,
    Z: 52,
  };

  let sum = 0;

  for (let letter of s) {
    let charNum = letter.charCodeAt();
    sum +=
      charNum >= 97 && charNum <= 122
        ? lowerCaseObj[letter]
        : charNum >= 65 && charNum <= 90
          ? upperCaseObj[letter]
          : charNum >= 48 && charNum <= 57
            ? Number(letter)
            : 0;
  }

  return sum;
}

var values = {};
    "abcdefghijklmnopqrstuvwxyz".split('').forEach((c, i) => values[c] = i + 1);
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('').forEach((c, i) => values[c] = i * 2 + 2);
    "0123456789".split('').forEach((c, i) => values[c] = i);

    console.log(values)
