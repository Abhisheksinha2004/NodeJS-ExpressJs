import express from "express";
import cors from "cors";
let app=express();
app.use(cors())  // third-party middleware to allow cross origin requests
const port=9000;
app.use(express.json()); // built-in middleware to parse the json reponse


let password="Abhi1234@";

//custom-middleware

app.use((req,res,next)=>{
    if(req.body.pass!=password){
        res.send("password does not match");
    }
    next();
})
// req.body process the parse data


app.get('/',(req,res)=>{
    res.json({name:"abhishek",age:22}) // converts javascript object into json reponse
})



app.post('/',(req,res)=>{

    console.log(req.body);
    res.send({success:true})
})


app.listen(port,()=>{
    console.log("server is started");
})