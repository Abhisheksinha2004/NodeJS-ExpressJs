import express from 'express';
const app=express();
const PORT=8000

app.use(express.json()) //middleware to parse json data

app.get('/',(req,res)=>{
    res.json({name:"Abhishek",roll:"402"});
})

app.post('/',(req,res)=>{
    let body=req.body //access the parse data
    console.log(body);
    res.send(body)
})

app.get('/about',(req,res)=>{
    res.send("<h1>THIS IS ABOUT SECTION</h1>")
})

app.get('/contact',(req,res)=>{
    res.send("<h1>THIS IS CONTACT SECTION PAGE</h1>")
})

app.get('/user',(req,res)=>{
    res.send("<h1>THIS IS USER SECTION</h1>")
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})

// nodemon helps to do changes without rapidly starting the server again and again