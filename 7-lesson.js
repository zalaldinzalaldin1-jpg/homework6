function task7() {
    let son = parseInt(prompt("Son kiriting!"));
    let result = [];

    for (let i = 1; i <= son; i++) {
        let digits = i.toString();
        let daraja = digits.length;
        let sum = 0;

        for (let j = 0; j < digits.length; j++) {
            let d = parseInt(digits[j]);
            sum += d ** daraja;  
        }

        if (sum === i) {
            result.push(i);
        }
    }

    console.log("armanstronge sonlari: ", result.join(", "));
}

task7();
