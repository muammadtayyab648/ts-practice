export{};
const totalTests: number=50;
const passingTests: number=49;
const criticalBugs: number=0;
const passRate=passingTests*100/totalTests;
if(passRate>=90 && criticalBugs===0){
    console.log(`Pass Rate: ${passRate}%: GO`)
}
else{
    console.log(`Pass Rate: ${passRate}%: NO GO`)
}