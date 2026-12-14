function distSameLetter(s) {
  let ourObj = {};

  for (let i = 0; i < s.length; i++) {
    ourObj[s[i]] = i;
  }

  //{ f: 4, a: 27, h: 26, b: 28, x: 30 }

  for (let letter in ourObj) {
    // console.log(s.indexOf(letter), ourObj[letter]);
    // console.log(ourObj[letter]);
    ourObj[letter] -= s.indexOf(letter);
  }
  

  let ourArr = ["", 0];
  for (let lett in ourObj) {
    if (ourObj[lett] > ourArr[1]) {
      ourArr[0] = lett;
      ourArr[1] = ourObj[lett];
    }
  }

  ourArr[1]++;

  return ourArr.join("");
}

// console.log(distSameLetter("fffffahhhhhhaaahhhhbhhahhhhabxx")); // "a23"
// console.log(distSameLetter("ucabcabcabcdfxhuizfgrsuixacbcx")); // "c28"
// console.log(distSameLetter("iaufzhaifxhuzofghabcbacdbuzoxih")); // "i30"
// console.log(distSameLetter("axaxfaaiiiofizxuiox")); //"x18"
// console.log(distSameLetter("fxfaufhacaaacaaabbbabaddb")); // "a19"
// console.log(distSameLetter("haaafhahhhuuuiuuuuiiifxxx")); // "f18"
// console.log(distSameLetter("fxauf")); // "f5"
// console.log(distSameLetter("ulthlipjnbpbgtgexsdokc")); // "f5"
// console.log(
//   distSameLetter(
//     "sggekkadgbttxmqxshvrebmfuwbbfxpmuehadunlmgioixeiboxpjvuntukrwajgydifkauqmsmchw",
//   ),
// );
// console.log(
//   distSameLetter(
//     "fzqrviqxxqjzflnpbyyxqvtcibutisfkbpsyciydqqluycyfpgjzqeftrrzdqtnszymymtxhjwipwyeyitvojrhvloe",
//   ),
// );






/*

They are asking me to calculate the longest run a letter has, from start to finish and return the letter and the number of time it has gone on that run

LOGIC
Log all occurances of all the letters in an object with a list, and then sort them, then take the first and the last and substract them using a loop that will replace the value of the list with itself

Then well have an object with all the letters and their max run
Then we'll use reduce to take the largest number


*/




/*

What I did: 
LOGIC:
Take every letter, then log where it appears, the result will be were it appeared last
then the next thing is to take where it appears first and substract from the last one we have

Then I created a list that was gonna help me display the output easily, 
It's logic is that we are going to loop over our object, and compare the value of the letter and the second element in the array which is set to 0 by default, if it is larger than it, it will replace it with the letter and its longest run (counted from indeces), the output is that I will end up with a letter and its longest run.

The next thing is to display it, but before doing that, I have to add 1 because the index I used to count started from zero and we're being asked the actual length of the distance.

Then I join the array and return it

*/