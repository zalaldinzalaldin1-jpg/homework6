function task11() {
    let umnojeniya = parseInt(prompt("son kiriting!"));

    for (let i = 1; i <= umnojeniya; i++) {
        for (let j = 1; j <= umnojeniya; j++) {
            console.log(`${i} x ${j} = ${i * j }`)
        }
        console.log('');
    }

}
task11()