const User = require('../models/user')
const jwt = require('jsonwebtoken')
const protect = async(req,res,next)=>{
    if(req.headers.authorization&&req.headers.authorization.startsWith("Bearer")){
        try{
            const link = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(link,process.env.JWT_SECRET);
            const user = await  User.findById(decoded.id)
            req.user = user;
            next();
        }catch(error){
            res.status(401).json({success:false,message:error.message})
        }
    }
    else{
         res.status(401).json({success:false,message:"token is not sreceived"})
    }
}
module.exports = protect;