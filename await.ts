/* 
async function getTestResult(){
    return "Login Test Passed"
}
async function showResult() {
    let result=await getTestResult();
    console.log(result)
    
}
showResult()
 */

/* 
async function getLoginStatus() {
    return "Checking Login Status"
}
async function showResults() {
    let status=await getLoginStatus()
    console.log(status)
}
showResults() 
*/


function loginUser() {
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve("Login Successful")
        },3000);
    })
   
}
async function checkLogin() {
    console.log("Checking Login");
    let result=await loginUser();
    console.log(result);
    console.log("Login Test Completed")
    
}
checkLogin()