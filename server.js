const express = require("express")
const app = express()
app.use(express.json())

let users = []

// get -> Read
app.get("/", (req, res)=>{
    // res.send("Your on Landing Page ....")
    res.send(users)
})

// post -> Create 
app.post("/create", (req, res)=>{
    let body = req.body
    users.push(body)
    // res.send(body) // Try this on Postman 
    res.send("User Saved Successfully")
})

// put -> Update - put pura object badal dega
app.put("/update/:id", (req, res)=>{
    let {id} = req.params
    let {name} = req.body
    let {age} = req.body
    let updatedusers = users.map((val)=>val.id === id ? {...val, name, age} : val) 
    users = updatedusers
    res.send("Updated Sucessfully.")
})


// Delete
app.delete("/delete/:id", (req, res)=>{
    let {id} = req.params // params main data String main aata hain 
    let newUserData = users.filter((val)=>val.id != id) // Jis user ki id same hogi usko chorr kar baaki sab send kardo. 
    users = newUserData 
    res.send(users)
})

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
    
})