function Dashboard({user,setUser}){

const logout=()=>{

setUser(null);

};

return(

<div>

<h2>Dashboard</h2>

<h3>
Welcome {user?.username}
</h3>

<p>
Email: {user?.email}
</p>

<button onClick={logout}>
Logout
</button>

</div>

);

}

export default Dashboard;