export{};
const response={
    status:200,
    body:{
        name:"tayyab",
        id:1,
    }
}
console.log(`Status:${response.status}`)
console.log(`ID:${response.body.id}`)
console.log(`Name:${response.body.name}`)

if(response.status===200 && response.body.name==="tayyab"){
    console.log("Test Passed")
}
else{
    console.log("Test Fail")
}