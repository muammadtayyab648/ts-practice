export{};
const results=["pass","pass","pass","empty","empty","pass", "Pass"];
let passed=0;
let failed=0;
let empty=0;

for (const result of results){
if (result==="pass"){
    passed++;
}
else if(result==="fail"){
    failed++;
}
else if(result==="empty"){
    empty++;
}
}

const executed=passed+failed
const passRate=passed*100/executed

if(passRate>=90 && failed===0){
    console.log(`Executed:${executed} | PassRate:${passRate.toFixed(1)}% | GO`)
}
else{
    console.log(`Executed: ${executed} | PassRate: ${passRate.toFixed(1)}% | NO GO`)
}