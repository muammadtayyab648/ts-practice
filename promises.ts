/* 
console.log("Tayyab1")
console.log("Tayyab2")
console.log("Tayyab3")
 */

/* 
console.log("Tayyab1")
setTimeout(() => {
    console.log("Tayyab 2")
}, 3000);
console.log("Tayyab3") 
*/


/* 
let myPromise=new Promise((resolve,reject)=>{
    let success=true;

    if (success){
        resolve("Operation Successfull")
    }
    else{
        reject("Operation Failed")
    }
})
myPromise
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
});
 */


/* 
let LoginPromise=new Promise((resolve,reject)=>{
    let success=false;
    if(success){
        resolve("User loginj successfull")
    }
    else{
        reject("Invalid username or password")
    }
})
LoginPromise
.then((results)=>{
    console.log(results)
})
.catch((errors)=>{
    console.log(errors)
})
 */


let paymentPromise=new Promise((resolve, reject)=>{
    let PaymentSuccess=false;
    if (PaymentSuccess){
        resolve ("Payment Successfull")
    }
    else{
        reject ("Payment failed")
    }
})
paymentPromise
.then((result)=>{
    console.log(result)
})
.catch((result1)=>{
    console.log(result1)
})