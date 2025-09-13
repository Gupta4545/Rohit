const mongoose = require("mongoose");
const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    remark: String,
    userid: String,
    cdate: Date
});
const Task = mongoose.model('tasks', taskSchema);
module.exports = Task;