const express=require('express')
const app=express();


//ejs setup
app.set("view engine","ejs")

app.use(express.static('./public'))

//Middleware
app.use(function(req,res,next){
    console.log("Middleware working")
    next()
})

//routes
app.get('/',function(req,res){
    res.render('index') //-->uss route pe kon sa page render karna h ya dikhna h
})
app.get('/about',function(req,res){
    res.render('about',{user:"Rohit"})
})
app.get('/contact',function(req,res){
    res.render('contact')
})
app.get('/tags',function(req,res){
    res.render('tags')
})
app.get('/recipes',function(req,res){
    res.render('recipes')
})
app.get('/singlerecipe',function(req,res){
    res.render('singlerecepie')
})
app.get('/tagtemplate',function(req,res){
    res.render('tagtemplate')
})
app.listen(3000);