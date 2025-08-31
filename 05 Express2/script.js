const express=require("express")
const app=express();

//Middleware bhot saare bana skte h
app.use(function(req,res,next){
    console.log("First middle ware")
    next()
})
app.use(function(req,res,next){
    console.log("second middle ware")
    next()
})

app.get("/",function(req,res){
    res.send("Hello Home page")
})
app.get("/profile",function(req,res){
    res.send("Hello Home page")
})
app.get("/contact",function(req,res){
    res.send("Hello Home page")
})
app.listen(3000)