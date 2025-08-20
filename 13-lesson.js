function task13() {
    let son1 = parseFloat(prompt("birinchi sonni kiriting!"));
    let son2 = parseFloat(prompt("ekkinchi sonni kiriting!"));
    let son3 = parseFloat(prompt("uchinchi sonni kiriting!"));

    let engKatta = Math.max(son1, son2, son3);

    console.log("eng katta son: " + engKatta);
}
task13()