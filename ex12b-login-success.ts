export{};
let attempts=0;
const password=2;

while(attempts<3){
    attempts++;
    if(attempts===password){
        console.log(`Attempts: ${attempts}: Login Successful`)
        break;
    }
    console.log(`Attempts:${attempts}:Wrong Password`)
}
if(attempts!==password){
console.log(`Account Blocked`);
}