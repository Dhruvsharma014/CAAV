const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware')
const authorizeRoles = require('../middleware/authorizeRoles')
const {registerUser,loginUser} = require('../controllers/userControllers')
router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/profile',protect,authorizeRoles("admin"),(req,res)=>{
    res.status(200).json(req.user)
})
module.exports = router;