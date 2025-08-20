function task14(str) {
    if (str.length % 2 == 0) {
        return "juft uzunlik";
    }else {
        return "toq uzunlik";
    }
}

let matn = prompt("matn kiriting!");
let natija = task14(matn);
console.log(natija)