function isAllPossibilities(x){

    let benchM = x.length - 1;
    let sortedArr = x.sort((a,b) => a - b);
    // console.log(sortedArr);
    // console.log(benchM);
    let currCheck = benchM;
    let desc;
    for(let i = x.length - 1; i >= 0; i--){
        // console.log(`${sortedArr[i]} === ${currCheck}`)
        if(sortedArr[i] === currCheck){
            desc = true;
        }else{
            desc = false;
            break;
        }
        currCheck -= 1;
        // console.log(desc);
    }

    return desc;

}

console.log(isAllPossibilities([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83]))

// see if the numbers in the array are all up to the length - 1 of the array 
// 



// function isAllPossibilities(x){
//     let benchM = x.length - 1;

//     let desc ;
//     for(let i = benchM; i >= 0; i--){
//         if (x.has(i) === false){
//             desc = false;
//             break;
//         }else{
//             desc = true;
//         }
//     }
//     return desc;
// }

// console.log(isAllPossibilities([1,2,0,3]))