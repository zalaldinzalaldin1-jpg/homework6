function task17() {
    const isPalindrome = function(number) {
  const original = number.toString();
  const reversed = original.split('').reverse().join('');
  return original === reversed;
};

const input = prompt("son kiriting:");
console.log(isPalindrome(input));
}
task17()