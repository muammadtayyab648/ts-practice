export{};
const results=["pass","pass","fail","pass","fail","fail","fail","skip","pass","skip"]
for (const result of results){
    if(result==="skip"){
        continue;
    }
    console.log(`Results:${result}`)
}