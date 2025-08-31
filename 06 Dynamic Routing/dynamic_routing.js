const express=require('express')
const app=express();

//Middleware
app.use(function(req,res,next){
    console.log("Middleware working")
    next()
})

//routes
app.get('/',function(req,res){
    res.send('Home Page')
})
app.get('/profile',function(req,res){
    res.send('Profile Page')
})
app.get('/profile/rohit',function(req,res){
    res.send('Profile Page rohit')
})
app.get('/profile/rohan',function(req,res){
    res.send('Profile Page rohan')
})

//dynamic routing-->colon : ke baad jo likha rheta h usko params khte h
app.get('/profile/:username',function(req,res){
    res.send(`Profile Page ${req.params.username}`)
})










app.listen(3000);