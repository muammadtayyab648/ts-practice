type TestResult={
testName: string,
duration: number,
status: string,
browser?: string,
}

let loginTest:TestResult={
    testName: "alpha",
    duration: 5,
    status: "passed",
    browser: "chrome",
}
let signupTest:TestResult={
    testName: "beta",
    duration: 8,
    status: "failed",
}

console.log("login Test Result: ",loginTest);

console.log("Signup Test Result: ",signupTest);