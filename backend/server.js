const express=require("express");
const cors=require("cors");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/check",(req,res)=>{
let {amount}=req.body;
let risk=0;

if(amount>10000) risk+=50;
if(Math.random()>0.5) risk+=30;

let status="Safe";
if(risk>=70) status="Blocked";

res.json({risk,status});
});

app.listen(3000,()=>console.log("Server running"));