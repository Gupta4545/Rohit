const express = require('express');
const app = express();
const PORT = 5000;
const mongoose = require('mongoose');
const usersRoutes = require("./route/userroute")
const taskRoutes = require("./route/taskroute")
const cors = require('cors')

app.use(cors())
app.use(express.json())

app.use(usersRoutes, taskRoutes)

app.get('/', (req, res) => {
    res.send("Hello Rohit..!")
})

async function connectiondb() {
    await mongoose.connect("mongodb+srv://rohit:rohit123@cluster0.uzpgs7e.mongodb.net/", {
        dbName: "UsersDb",
    })
}
connectiondb().catch((err) => console.error(err))



app.listen(PORT, () => {
    console.log("app is running on " + PORT);
})