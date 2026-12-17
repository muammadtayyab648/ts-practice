export{};
function checkScore(score:number):string{
    if(score>=80){
        return "PASS";
    }
return "FAIL";
}
console.log(`Result: ${checkScore(75)}`)

console.log(`Result: ${checkScore(80)}`)

console.log(`Result: ${checkScore(85)}`)

console.log(`Result: ${checkScore(95)}`)

console.log(`Result: ${checkScore(79)}`)