const express = require('express');
const app = express();
const path = require('path');
const qrcode = require('qrcode');

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.render('index');
})

app.post('/lydia',(req,res)=>{
    const browserdata = req.body.qrcodedata;
    qrcode.toDataURL(browserdata,(err,imageurl)=>{
        res.render('lydia',{"passingdata":imageurl});
    })
})

app.listen(20000, () => {
    console.log("Server listening with high fidelity styling on port 20000");
});