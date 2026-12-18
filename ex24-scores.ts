// export{};
// const num=[2,3,4,5,6];
// const double=num.map((r)=>r*2);

// console.log(`Result: ${double}`)

export{};
const scores=[23,76,96,35,79,81,57,87,65,90]
const Filtering=scores.filter((r)=>r>=80);
console.log(`FilterList:${Filtering}`)
console.log(`Length:${Filtering.length}`)
const Mapping=scores.map((m)=>m>=80 ? "PASS": "FAIL");
console.log(`MapResult:${Mapping}`)
