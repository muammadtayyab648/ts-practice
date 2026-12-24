export{};
type testResult={
    name:string;
    status:string;
}

const results=[
    {name:"login",status:"pass"},
    {name:"signup",status:"fail"},
    {name:"checkout",status:"fail"},
    {name:"search",status:"pass"},
    {name:"logout",status:"pass"},
]
const failed=results.filter((r)=>r.status==="fail");
console.log(`Failed Count:${failed.length}`);

const names=results.map((r)=>r.name);
console.log(`All Names:${names}`);

const Checkout=results.find((r)=>r.name==="checkout");
console.log(`Checkout Staus: ${Checkout.status}`)

const Payment=results.find((r)=>r.name==="payment");
console.log(Payment)