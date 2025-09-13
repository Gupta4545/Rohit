const User=require("./../db/user")


async function adduser(userModel){
    let user=new User({
        ...userModel
    })
    await user.save();
    return user.toObject()
}

async function getusers(){
   const user= await User.find();
    return user.map(x=>x.toObject())
}

async function getuser(id){
   const user= await User.findById(id);
    return user.toObject();
}
 async function updateuser(id,userModel){
    const filter={_id:id};
    await User.findByIdAndUpdate(filter,userModel)
 }
  async function deleteuser(id){
    await User.findByIdAndDelete(id)
 }


module.exports={adduser,getusers,getuser,updateuser,deleteuser}