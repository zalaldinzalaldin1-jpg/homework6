function task20() {
    const isPerfectNumber = n => {
  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) sum += i;
  }
  return sum === n;
};

const input = prompt("son kiriting!:");
const num = Number(input);

if (!isNaN(num) && num > 0 && Number.isInteger(num)) {
  console.log(isPerfectNumber(num));
} 

}
task20()