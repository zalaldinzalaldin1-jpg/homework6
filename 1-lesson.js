function task1() {
    let son1 = Number(prompt("son kriting!"));
    let maxDigit = 0;

    while (son1 > 0) {
        let digit = son1 % 10;
        if (digit > maxDigit) {
            maxDigit = digit;
        }
        son1 = Math.floor(son1/10)
    }

    console.log("eng katta raqam: ", maxDigit)
}
task1()