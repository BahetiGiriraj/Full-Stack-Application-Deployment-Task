const express=require("express");
const cors=require("cors");

const authRoutes=require("./routes/authRoutes");

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api",authRoutes);

app.get("/",(req,res)=>{

res.send("Backend running");

});

app.listen(5001,()=>{

console.log("Server started");

});