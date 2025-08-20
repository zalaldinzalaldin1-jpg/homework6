function task6() {
    let son = Number(prompt("son kiriting!"));

    son = Math.abs(son);
    let count = 0;

    do {
        son = Math.floor(son / 10);
        count++;
    }while (son > 0);
    console.log("natija: " + count);
}
task6();