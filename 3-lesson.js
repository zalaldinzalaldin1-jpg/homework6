function task3() {
    let tubSon = prompt("Son kiriting!");
    tubSon = parseInt(tubSon); 
    let i = 2;

    while (i <= tubSon) {
        let tub = true;
        let j = 2;

        while (j <= Math.sqrt(i)) {
            if (i % j === 0) {
                tub = false;
                break;
            }
            j++;
        }

        if (tub) {
            console.log(i);
        }

        i++; 
    }
}
task3();
