const multiplyDigits = num => 
  String(num)               
    .split('')               
    .reduce((acc, digit) => acc * Number(digit), 1); 

console.log(multiplyDigits(234));
