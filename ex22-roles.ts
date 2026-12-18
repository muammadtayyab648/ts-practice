export{};
function hasAccess(roles:string[],role:string):boolean{
    return roles.includes(role);
}
const userRoles=["Editor","Viewer","admin"];
console.log(`Access:${hasAccess(userRoles,"admin")}`)

console.log(`Access:${hasAccess(userRoles,"Admin")}`)

console.log(`Access:${hasAccess(userRoles,"viewer")}`)

console.log(`Access:${hasAccess(userRoles,"vieweR")}`)

console.log(`Access:${hasAccess(userRoles,"editor")}`)