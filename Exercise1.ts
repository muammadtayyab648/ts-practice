type TestCase={
    testName:string,
    email:string,
    password:string;
    status:"passed" | "failed",
    duration:number
};
let loginTests:TestCase[]=[
    {
        testName:"Valid Login",
        email:"user@gmail.com",
        password:"12345",
        status:"passed",
        duration:3

    },
    {
        testName:"Invalid Login",
        email:"wrong@gmail.com",
        password:"3425",
        status:"failed",
        duration:6
    }
]
loginTests.forEach((tests)=>{
    console.log(tests.testName, tests.status)
})

let passedTests=loginTests.filter((r)=>{
    return r.status==="passed";
})
console.log("Total Passed Tests:", passedTests.length);

function getData<T>(data:T):T{
    return data;
}
console.log(getData("Login Testing"));
console.log(getData(400));