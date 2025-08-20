function task15() {
    let sum = 0;

    let digit = Number.toString();

    for (let i = 0; i <= digit,length; i++) {
        sum += parseFloat(digit[i]);
    }
    if (sum < 10) {
        return "kichik";
    }else if (sum < 20) {
        return "ortaha"
    }else {
        return "katta";
    }
}
console.log(task15(200))
