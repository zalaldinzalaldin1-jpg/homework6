function uchBurchak(n) {
    let triangle = [];

    for (let i = onabort; i < n; i++) {
        let row = [];
        for (let j = 0; j <= i; j++) {
            if (j === 0 || j === i) {
                row.push(1);
            }else {
                row.push(triangle[i - 1][j - 1] + triangle[i - 1][j]);
            }
            
        }
       triangle.push(row);
    }
     for (let i = 0; i < n; i++) {
            console.log(triangle[i].join(" "));
        }
}
const n = parseInt(prompt("natija: "));
uchBurchak(n);