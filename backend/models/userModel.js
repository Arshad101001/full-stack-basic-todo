const {createHmac, randomBytes} = require('crypto'); // for hashing
const { Schema, model } = require('mongoose');

// creating the schema
const userSchema = new Schema({
    username: {type: String, required: true,},
    email: {type: String, required: true, unique: true, },
    salt: {type: String, },
    password: {type: String, required: true, select: false, },
});

// this is a middleware that executes before saving the data or inserting the data 
// it is basicaly for hasing the password 
userSchema.pre('save', async function(next){
    const user = this; // here this refer to the user which are going to be inserted in database
    if(!user.isModified("password")) return;

    // hashing the password
    const salt = randomBytes(16).toString();
    const password = createHmac("sha256", salt).update(user.password).digest("hex");

    // modifying the current user salt and password value
    this.salt = salt;
    this.password = password;
});


// creating the model and simply creating the collection and store its reference
const User = model("user", userSchema);

module.exports = User;