// custom middleware thats keeps on check whether user is logged in or not
// importing the jwt to verify the token is authentic or not
const jwt =  require('jsonwebtoken');

// importing the user model to fetch the user from database and set it into req header
const User = require('../models/userModel');


const authenticate = async (req, res, next)=>{
    // first fetch the token toke from req header
    const token = req.cookies.token;

    // chekcs if token available or not
    if (!token) {
        return res.status(401).json({ message: "Unauthorized"});
    }
    try {
        // try to verify or simply decode the token to original format
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // now set it to req.user header
        req.user = await User.findById(decoded._id);
        
    } catch (error) {
        return res.status(401).json({ message: "" + error.message});
    }

    next();
    
}

module.exports = {
    authenticate,
}