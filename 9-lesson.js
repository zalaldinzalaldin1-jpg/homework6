function task9() {
    let son  = prompt("son kiriting!");

    let sum = 0;

    for(let i = 1; i <= son; i++){
        if (i % 3 === 0 || i % 5 === 0) {
            sum += i;
        }
    }
    console.log("natija: ", sum)
}
task9()