const express=require("express");
const qrcode=require("qrcode");
const path=require("path");
const app=express();

app.set("view engine","ejs");
app.set("views",path.resolve("./Views"));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get("/qrcode",(req,res)=>{
    return res.render('form.ejs');
});

app.post("/qrcode",(req,res)=>{
    const url=req.body.url;
    qrcode.toDataURL(url,(err,qrurl)=>{
        if(err) return res.send("Something went Wrong !");
        return res.render('qr.ejs',{Url:qrurl});
    })
});

app.listen(8000,()=>console.log("Server Started at Post : 8000"));