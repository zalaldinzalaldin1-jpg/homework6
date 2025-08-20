function task16() {
    const parolniTekshir = function(parol) {
  return parol.length >= 8 ? "yaroqli parol!" : "yaroqsiz parol!";
};

const parol = prompt("Parolingizni kiriting:");
console.log(parolniTekshir(parol));

}
task16()