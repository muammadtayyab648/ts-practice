export{};
const statusCode=200;
if(statusCode===200){
    console.log(`Status Code: ${statusCode}: OK`)
}
else if(statusCode===400){
    console.log(`Status Code: ${statusCode}: BAD REQUEST`)
}
else if (statusCode===500){
    console.log(`Status Code: ${statusCode}: SERVER ERROR`)

}
else{
    console.log(`Status Code: ${statusCode}: UNKNOWN`)
}