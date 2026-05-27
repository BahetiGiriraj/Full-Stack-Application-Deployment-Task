import {useState} from "react";

const API_URL=import.meta.env.VITE_API_URL;

function Login({setUser}){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const login=async()=>{

try{

const response=await fetch(
`${API_URL}/api/login`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

}
);

const data=await response.json();

if(data.user){

setUser(data.user);

}else{

alert(data.message);

}

}catch(error){

console.log(error);

}

};

return(

<div>

<h2>Login</h2>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={login}>
Login
</button>

</div>

);

}

export default Login;