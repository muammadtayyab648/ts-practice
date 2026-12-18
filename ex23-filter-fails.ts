export{};
const results=["fail","pass","fail","fail","fail","pass"]
const fails=results.filter((r)=>r==="fail")
console.log(`Result:${fails}`)
console.log(`Length:${fails.length}`)