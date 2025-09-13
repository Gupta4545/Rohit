const Task = require("./../db/task");


async function addtask(taskModel){
    let task=new Task({
        ...taskModel
    })
    await task.save();
    return task.toObject()
}

async function gettasks(){
   const task= await Task.find();
    return task.map(x=>x.toObject())
}

async function gettask(id){
   const task= await Task.findById(id);
    return task.toObject();
}
 async function updatetask(id,taskModel){
    const filter={_id:id};
    await Task.findByIdAndUpdate(filter,taskModel)
 }
  async function deletetask(id){
    await Task.findByIdAndDelete(id)
 }


module.exports={addtask,gettasks,gettask,updatetask,deletetask}