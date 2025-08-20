function task2() {
    let son = prompt("son kiriting!");

    let binary = "";

    while (son > 0) {
        let qoldiq = son % 2;
        binary = qoldiq + binary;
        son = Math.floor(son / 2)
    }
    console.log("Natija: " + binary);
}
task2()