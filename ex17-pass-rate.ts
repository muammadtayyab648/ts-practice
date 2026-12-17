export{};
function passRate(passed:number, total:number):number{
    if (total===0){
        return 0;
    }
    return(passed*100/total);
}
console.log(`Pass Rate: ${passRate(9,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(8,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(7,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(6,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(5,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(10,10).toFixed(1)}%`)

console.log(`Pass Rate: ${passRate(7.6,10).toFixed(1)}%`)

console.log(`0 of 0 -> ${passRate(0, 0)}%`);
