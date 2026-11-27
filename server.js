// const express = require("express");
// const app = express();


// let user = [{
//     name: "Aftab",
//     age: 23,
// }]
// app.get("/", (req, res) => {
//   res.send(user);
// });

// app.listen(3000, () => {
//   console.log("App is Running on Port 3000");
// });



// const express = require("express");
// const app = express();
// app.use(express.json())

// // get -> Read
// let user = []

// app.get("/", (req, res) => {
//   res.send(user);
// //   res.send("Your on Landing Page...")
// });

// // post -> Create
// app.post("/create", (req, res) =>{
//     let body = req.body
//     res.send(body)
// })

// app.listen(3000, () => {
//   console.log("App is Running on Port 3000");
// });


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

// Delete
app.delete("/delete/:id", (req, res)=>{
    let {id} = req.params
    let newUserData = users.filter((val)=>val.id != id) // Jis user ki id same hogi usko chorr kar baaki sab send kardo. 
    users = newUserData 
    res.send(users)
})

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
    
})