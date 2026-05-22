const jwt = require('jsonwebtoken');
const tokenGeneration = (id)=>{
   return  jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'3d'});
}
module.exports = tokenGeneration;