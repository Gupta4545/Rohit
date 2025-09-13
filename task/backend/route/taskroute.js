const express=require("express")
const router=express.Router();
const {addtask,gettasks,gettask,updatetask,deletetask}=require("./../handller/taskhandller")

 router.post('/tasks', async(req,res)=>{
    //console.log(req.body)
    await addtask(req.body)
    res.send("done")
 })

  router.get('/tasks', async(req,res)=>{
    let tasks= await gettasks();
    res.send(tasks)
 })

   router.get('/tasks', async(req,res)=>{
   // console.log("id",red.params["id"])
    let tasks= await gettasks();
    res.send(tasks)
 })
    router.get('/tasks/:id', async(req,res)=>{
  //  console.log("id",req.params["id"])
    let task= await gettask(req.params["id"]);
    res.send(task)
 })
     router.put('/tasks/:id', async(req,res)=>{
    console.log("id",req.params["id"])
    await updatetask(req.params["id"],req.body);
    res.send()
 })

      router.delete('/tasks/:id', async(req,res)=>{
   // console.log("id",req.params["id"])
    await deletetask(req.params["id"]);
    res.send()
 })



 module.exports=router;