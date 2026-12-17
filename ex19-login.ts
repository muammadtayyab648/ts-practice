export{};
const login=(user:string,pass:string): boolean=>{
    if(user==="tayyab" && pass==="tayyab321"){
        return true;
    }
    return false;

}
console.log(`right/right: ${login("tayyab","tayyab321")}`)
console.log(`right/wrong: ${login("tayyab","tayyab3321")}`)
console.log(`wrong/right: ${login("tayyab3","tayyab321")}`)
console.log(`wrong/wrong: ${login("tayya4b","tayyab2321")}`)