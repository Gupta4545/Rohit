const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    contact: Number,
    address: String,
    password: String,
    cnfpassword: String,
    Date: String
});
const User = mongoose.model('users', userSchema);
module.exports = User; 