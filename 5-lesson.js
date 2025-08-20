function task5() {
    const prompt = require('prompt-sync')(); 

    let sonOlish = parseInt(prompt("Son kiriting: "));
    let a = 0, b = 1;

    do {
        process.stdout.write(a + " "); 
        let next = a + b;
        a = b;
        b = next;
    } while (a <= sonOlish);
}
task5(); 
