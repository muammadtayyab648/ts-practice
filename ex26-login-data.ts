export{};
type loginData={
    userName:string;
    password:string;
}
const validUser:loginData={userName:"tayyab",password:"tayyab321"};
const emptyUser:loginData={userName:"tayyab",password:""};
const wrongpass:loginData={userName:"tayyab",password:"dfsd"};

function canLogin(data:loginData):boolean{
    return data.userName==="tayyab" &&  data.password==="tayyab321";


}
console.log(`ValidUser:${canLogin(validUser)}`)
console.log(`EmptyUser: ${canLogin(emptyUser)}`);
console.log(`WrongPass: ${canLogin(wrongpass)}`);