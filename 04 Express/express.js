const express=require('express')
const app=express();


//Middleware-->is a function which run after the request send and just before it accept
app.use(function(req,res,next){
    console.log("I am Middle ware");
    next();
})

app.use(function(req,res,next){
    console.log("I am second")
    next();
})







app.get("/",function(req,res){
    res.send("Hey hello");
})

app.get("/profile",function(req,res){
    res.send("Profile")
})



app.listen(3000);