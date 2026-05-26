const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();


// Middleware

app.use(cors());
app.use(express.json());


// Test Route

app.get("/", (req,res)=>{

    res.send("Backend working");

});


// Database Connection

const db = mysql.createConnection({

    host:"mysql",
    port:3307,
    user:"root",
    password:"test@123",
    database:"loginapp"

});

db.connect((err)=>{

    if(err){

        console.log("Database Error:",err);

    }

    else{

        console.log("Database connected");

    }

});




// Register API

app.post("/register", async(req,res)=>{

try{

const {name,email,password}=req.body;

const hashedPassword=
await bcrypt.hash(password,10);

db.query(

"INSERT INTO users(name,email,password) VALUES (?,?,?)",

[name,email,hashedPassword],

(err,result)=>{

if(err){

return res.status(500).json({

message:err.message

});

}

res.json({

message:"User Registered"

});

}

);

}

catch(error){

res.status(500).json({

message:error.message

});

}

});






// Login API

app.post("/login",(req,res)=>{

const {email,password}=req.body;

db.query(

"SELECT * FROM users WHERE email=?",

[email],

async(err,result)=>{

if(err){

return res.status(500).json({

message:err.message

});

}

if(result.length===0){

return res.status(404).json({

message:"User not found"

});

}

const user=result[0];

const validPassword=
await bcrypt.compare(
password,
user.password
);

if(!validPassword){

return res.status(401).json({

message:"Wrong Password"

});

}

const token=jwt.sign(

{id:user.id},

"secretkey",

{expiresIn:"1h"}

);

res.json({

message:"Login successful",

token

});

}

);

});



const PORT=5001;

app.listen(PORT,()=>{

console.log(
`Server running on port ${PORT}`
);

});