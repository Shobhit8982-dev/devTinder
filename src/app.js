const express = require('express');

const app = express();

app.get('/user', (req,res) => {
    res.send('user getapi, {firstname:"shobhit", lastname:"sahu"}')
})

app.post("/user", (req,res) => {
    res.send('user postapi, data saved successfully')
})

app.delete("/user", (req, res) => {
    res.send("user deleteapi, data deleted successfully")
})

app.patch("/user", (req, res) => {
    res.send("user patchapi, data updated successfully")
})

app.use('/test',(req,res) => {
    res.send('hello Test')
})
app.use('/hello/2',(req,res) => {
    res.send('hello 2222222')
})
app.use('/hello',(req,res) => {
    res.send('hello hello')
})

app.listen(3000,() => {
    console.log('Server is running on port 3000');
})           
