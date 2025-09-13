const express = require("express")
const router = express.Router();
const multer = require("multer");
const { adduser, getusers, getuser, updateuser, deleteuser } = require("./../handller/userhandller")

const upload = multer({
   storage: multer.diskStorage({
      destination.function(req, eresp)

   })
})
router.post('/users', async (req, res) => {
   console.log(req.body)
   await adduser(req.body)
   res.send("done")
})

router.get('/users', async (req, res) => {
   let users = await getusers();
   res.send(users)
})

router.get('/users', async (req, res) => {
   // console.log("id",red.params["id"])
   let users = await getusers();
   res.send(users)
})
router.get('/users/:id', async (req, res) => {
   //  console.log("id",req.params["id"])
   let user = await getuser(req.params["id"]);
   res.send(user)
})
router.put('/users/:id', async (req, res) => {
   console.log("id", req.params["id"])
   await updateuser(req.params["id"], req.body);
   res.send()
})

router.delete('/users/:id', async (req, res) => {
   // console.log("id",req.params["id"])
   await deleteuser(req.params["id"]);
   res.send()
})



module.exports = router;