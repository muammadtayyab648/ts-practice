type TestResult1={
    testName:string,
    status:"passed"|"failed"|"skipped",
    duration:number,
    browser:string
}
let testResults:TestResult1[]=[
{ testName:"Login Test",
    status:"passed",
    duration:4,
    browser:"Chrome"
},
{
    testName:"SignUp Test",
    status:"failed",
    duration:5,
    browser:"Firefox"
},
{
    testName:"Payment Test",
    status:"skipped",
    duration:7,
    browser:"Explorer"
},
{
    testName:"Search Test",
    status:"passed",
    duration:2,
    browser:"Edge"
},
{
    testName:"Profile Test",
    status:"failed",
    duration:5,
    browser:"Firefox"
}
];
testResults.forEach((tests)=>{
    console.log(tests.testName,":",tests.status,":",tests.duration);
});
let FailedTests=testResults.filter((r)=>{
    return r.status==="failed" 
});

let SkippedTests=testResults.filter((r)=>{
    return r.status==="skipped"
})
console.log("Total Failed Tests: ", FailedTests.length);
console.log("Total Skipped Tests: ", SkippedTests.length)

let paymentTest=testResults.find((r)=>{
    return r.testName==="Payment Test"
})
console.log("Payment Test:" ,paymentTest );

// let TotalDuration=testResults.forEach((r)=>{

//     console.log("Total Duration: ", r.duration)
// })

let TotalDuration=0;
testResults.forEach((r)=>{
TotalDuration=TotalDuration+r.duration;
   
})
 console.log("Total Execution Time is"  , TotalDuration , "seconds")
