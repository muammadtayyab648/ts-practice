export{};
const results=["pass","pass","fail","empty","empty","pass"];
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

if(passed>=90 && failed===0){
    console.log(`Executed:${executed} | PassRate:${passRate}% | GO`)
}
else{
    console.log(`Executed: ${executed} | PassRate: ${passRate} | NO GO`)
}

