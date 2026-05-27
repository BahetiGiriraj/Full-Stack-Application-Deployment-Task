import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import "./App.css";

function App(){

const [showLogin,setShowLogin]=useState(true);
const [user,setUser]=useState(null);

return(

<div className="container">

<h1>Mini Login App</h1>

{

user ?

<Dashboard
user={user}
setUser={setUser}
/>

:

showLogin ?

<Login setUser={setUser}/>

:

<Signup setUser={setUser}/>

}

{

!user &&

<button
onClick={()=>setShowLogin(!showLogin)}
>

{
showLogin
?
"Create Account"
:
"Already have account?"
}

</button>

}

</div>

);

}

export default App;