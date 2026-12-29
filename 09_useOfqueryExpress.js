//req.query is an object that stores query parameters from the URL.
// Query parameter are sent as key-value pair in the url after the ? symbol and are typically used for filtering ,searching,etc.
import express from 'express';
const app=express();
const PORT =5000


app.get('/user',(req,res)=>{
    res.json(users)
})
app.listen(PORT,()=>{
    console.log(`server is started at ${PORT}`)
}
)

let users=[
    
  {
    "id": 101,
    "name": "Abhishek Sinha",
    "age": 22,
    "department": "Engineering",
    "role": "Backend Developer",
    "salary": 45000
  },
  {
    "id": 102,
    "name": "Rahul Kumar",
    "age": 24,
    "department": "IT",
    "role": "Frontend Developer",
    "salary": 40000
  },
  {
    "id": 103,
    "name": "Priya Sharma",
    "age": 23,
    "department": "HR",
    "role": "HR Executive",
    "salary": 35000
  },
  {
    "id": 104,
    "name": "Amit Verma",
    "age": 26,
    "department": "Engineering",
    "role": "Full Stack Developer",
    "salary": 55000
  },
  {
    "id": 105,
    "name": "Sneha Singh",
    "age": 25,
    "department": "Finance",
    "role": "Accountant",
    "salary": 42000
  }
]

app.get('/user/:id',(req,res)=>{
    let id=req.params.id;
    let existingUser=users.find((user)=>user.id==id)

    if(!existingUser){
        return res.send("User not found")
    }

    res.json(existingUser)
})
app.get("/search",(req,res)=>{
    console.log(req.query)
    res.send("hello");
})