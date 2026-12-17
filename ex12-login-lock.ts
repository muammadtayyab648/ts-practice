export{};

let attempts=0;
while(attempts<3){
    attempts++;
    console.log(`Attempts: ${attempts}: wrong password`);
}
console.log("Account Locked");