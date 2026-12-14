function ensureEven(n) {
  if(n > 0){
      n = Math.floor(n);
      if(n % 2 != 0){
          n++;
      }
  }else{
      n = Math.ceil(n);
      if(n % 2 != 0){
          n--;
      }
  }
  return n;
}

console.log(ensureEven(-1.5));
// console.log("1" == 1);

// Was confused how -0 and 0 are equal