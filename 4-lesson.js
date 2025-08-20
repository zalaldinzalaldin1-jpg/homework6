function task4() {
    let son = prompt("son kiriting!");
    let Number = parseInt(son);
    let sum = 0;

    do {
        sum + Number % 10;
        Number = Math.floor(Number / 10);
    }while (Number > 0);

    if (sum % 2 === 0) {
        console.log("juft");
    }else {
        console.log("toq");
    }
}
task4()