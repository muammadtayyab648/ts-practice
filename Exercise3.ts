function loginUser():Promise<string>{
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let loginSuccess=false;
            if(loginSuccess){
                resolve("Login Successful")
            }
            else{
                reject("Invalid username or password")}
        }, 2000);
    })
};

loginUser()
.then((result)=>{
    console.log("Result:",result)
})
.catch((error)=>{
    console.log("Result:", error)
})