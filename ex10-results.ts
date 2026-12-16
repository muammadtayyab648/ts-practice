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
console.log(`Total:${results.length} | Passed: ${passed} | Failed: ${failed} | Empty: ${empty}`)