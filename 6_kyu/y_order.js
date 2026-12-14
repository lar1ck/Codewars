function order(words){
    return words.trim().length !== 0 ? words.split(" ").map((word) => [word, (word.match(/\d+/))[0]]).sort((a,b) => a[1] - b[1]).map(marker => marker[0]).join(" ") : "";
}

console.log(order("4of Fo1r pe6ople g3ood th5e the2"))
