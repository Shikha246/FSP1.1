const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();


const SECRET_KEY ="supersecretadmin";
const JWT_SECRET ="your_jwt_secret";
app.use(express.json());
const verifyJWT = (req,res,next) =>{
    const token = req.headers["authorization"];

    if(!token){
        return res.status(401).json({message:"No token provided."});
    }
    try{
        console.log(token);
        const decodeToken = jwt.verify(token,JWT_SECRET);
        req.user = decodeToken;
        next();
    }catch(error){
        return res.status(402).json({message:"Invalid Secret"})
    }
}
app.post('/admin/login',(req,res) => {
    // This you will get from frontend
    const {secret} = req.body

    if(secret === SECRET_KEY){
        const token = jwt.sign({role:"admin"}, JWT_SECRET,{expiresIn:"24h"});
        res.json({token:token});
        // res.json({message: "Access Granted"});
    }else{
        res.json({message:"Invalid Secret"});
    }
});

// creating a middleware to verify jwt token
app.get('/admin/api/data',verifyJWT,(req,res) =>{
    res.json({message: "Protected route accessible"});
});

app.listen(5000,() => console.log("Server is running on 5000"));