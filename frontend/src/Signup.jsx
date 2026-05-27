import {useState} from "react";

const API_URL=import.meta.env.VITE_API_URL;

function Signup({setUser}){

const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const signup=async()=>{

try{

const response=await fetch(
`${API_URL}/api/signup`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
email,
password
})

}
);

const data=await response.json();

if(data.message==="Signup success"){

setUser({
username,
email
});

}else{

alert(data.message);

}

}catch(error){

console.log(error);

}

};

return(

<div>

<h2>Signup</h2>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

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

<button onClick={signup}>
Signup
</button>

</div>

);

}

export default Signup;