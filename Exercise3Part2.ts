function loginUser1():Promise<string>{
    return new Promise((resolve,reject)=>{
        let loginSuccess1=false;
        if(loginSuccess1){
            resolve("Login Successful");
        }
        else{
            reject("Invalid username or password")
        }
    })
}

/* 
async function runLoginTest() {
    try{
    console.log("Login Test Started")
    let result=await loginUser1();
    console.log("Result:", result)
    }
    catch(error){
        console.log("Login Test Failed:",error)
    }
    
}
runLoginTest() 
*/


async function runLoginTest1() {
    try{
        let result1=await loginUser1();
        console.log("Result:", result1)
    }
    catch(error){
        console.log("Login Test FAiled:",error);
        }
    }

    runLoginTest1();
    
