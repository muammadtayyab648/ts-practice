export{};
function statusCode(code:number):string{
    if(code===200){
        return "OK";
    }
    if(code===404){
        return "Not Found"
    }
    if(code===500){
        return "Server Error"
    }
return "Unknown";
}
console.log(`200 -> Status: ${statusCode(200)}`);
console.log(`404 -> Status: ${statusCode(404)}`);
console.log(`500 -> Status: ${statusCode(500)}`);
console.log(`250 -> Status: ${statusCode(250)}`);
console.log(`499 -> Status: ${statusCode(499)}`);
console.log(`501 -> Status: ${statusCode(501)}`);
console.log(`220 -> Status: ${statusCode(220)}`);