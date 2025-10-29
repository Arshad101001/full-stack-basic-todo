const { z, email } = require("zod"); // for validation
const jwt = require('jsonwebtoken'); // for token
const { createHmac } = require('crypto'); // for hashing
const User = require('../models/userModel');

// this is for validation 
const userSchema = z.object({
    email: z.string().email({ message: "invalid email address" }), // checks the email if not satisfied the condition the it throws the error
    username: z.string().min(3, { message: "Username must be atleast 3 character long" }), // checks the username must be atleast 3 character long in not throws error
    password: z.string().min(6, { message: "Password must be atleast 6 character long" }), // checks the password must be atleast 6 character long in not throws error
})

// registering or signup the user
const register = async (req, res) => {
    const { username, email, password } = req.body; // extract the data from req.body

    // if any field is not provided it returns and throws the error
    if (!email || !username || !password) {
        return res.status(400).json({ message: "All fields are required" })
    }

    const validation = userSchema.safeParse({ username, email, password }); // safe parsing to check the validation return success and error
    if (!validation.success) {
        const errorMessage = validation.error.issues.map(err => err.message);
        return res.status(400).json({ errors: errorMessage });
    }

    // checking if the entered email is already registered or not
    const user = await User.findOne({ email });
    if (user) {
        return res.status(400).json({ message: "User already exist" })
    }

    // finally after all validation creating the user
    const newUser = await User.create({ username, email, password })
        .then((user) => res.status(201).json({ message: "User registered successfully", user }))
        .catch((err) => {
            console.log(err);
            res.status(500).json({ message: "Error while registering user" });
        });

};

// login or signin the user 
const login = async (req, res) => {
    const { email, password } = req.body; // extract the data from req.body

    // if any field is not provided it returns and throws the error
    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" })
    }
    
    // finding and fetching the record from database
    const user = await User.findOne({email}).select("+password"); // we have select because in the schema we have added select: false
    if(!user) {
        return res.status(400).json({ message: "User does not exist" });
    }
    
    // creating hash of the password which is provided by user to check if it matches the hash stored in database or not
    const hashedPassword = createHmac("sha256", user.salt).update(password).digest("hex");
    if (hashedPassword === user.password) {
        // if hashed matched then creating a user data as paylod and creating token of that
        const payload = {
            _id: user._id,
            username: user.username,
            email: user.email,
        };
        const token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn: "10d"});
        // storing the token in cookie 
        res.cookie('token', token);
        return res.status(200).json({ message: "User logged in successfully", token });

    }
    else{
        return res.status(400).json({ message: "Invalid user credentials" });
    }
    

};

const logout = (req, res) => {
    // res.clearCookie("token");
    return res.status(200).clearCookie("token").json({ message: "User logged out successfully" });
};

module.exports = {
    register,
    login,
    logout,
}