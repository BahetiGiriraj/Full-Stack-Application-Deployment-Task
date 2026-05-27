const express = require("express");

const router = express.Router();

const db = require("../db");


// SIGNUP
router.post("/signup",(req,res)=>{

const {username,email,password}=req.body;

console.log("Received:",req.body);

db.query(
"INSERT INTO users(username,email,password) VALUES(?,?,?)",
[username,email,password],
(err,result)=>{

if(err){

console.log("SQL Error:",err);

return res.status(500).json(err);

}

console.log("Inserted Successfully");

res.json({

message:"Signup success"

});

});

});


// LOGIN
router.post("/login",(req,res)=>{

const {email,password}=req.body;

console.log("Login Request:",req.body);

db.query(

"SELECT * FROM users WHERE email=? AND password=?",
[email,password],

(err,result)=>{

if(err){

console.log("SQL Error:",err);

return res.status(500).json(err);

}

if(result.length>0){

console.log("Login Success");

res.json({

message:"Login success",
user:result[0]

});

}else{

console.log("Invalid Credentials");

res.status(401).json({

message:"Invalid credentials"

});

}

});

});

module.exports=router;