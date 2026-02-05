require('dotenv').config();
const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send('Gaurav Mishra')
});

app.get("/twitter",(req,res)=>{
    res.send('Ayushi Dubey')
})

app.get("/login",(req,res)=>{
    res.send('<h1>Please Dubey Man jao</h1>')
})

app.listen(process.env.PORT, () => console.log("Server running on port " + PORT));