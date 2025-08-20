const longestWord = str => {
  const words = str.split(' ');
  let longest = '';

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
};

const input = prompt("Satr kiriting:");
console.log("eng uzun soz: " + longestWord(input));
