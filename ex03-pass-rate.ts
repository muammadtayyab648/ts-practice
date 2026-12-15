export{};
const totalTestcase=40;
const passedTestcase=35;
const failedTestcase=totalTestcase-passedTestcase;
const passRate=passedTestcase*100/totalTestcase;
console.log(` TotalTestCases:${totalTestcase} | PassTestCases:${passedTestcase} | FailedTestcases: ${failedTestcase} | PassRate:${passRate}% `)