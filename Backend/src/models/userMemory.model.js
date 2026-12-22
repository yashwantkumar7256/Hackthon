import mongoose from "mongoose";

const userMemorySchema = new mongoose.Schema({

    userId:{
        type:String,
        required:true,
        unique:true
    },
    facts:[{
        type:String
    }],
    updatedAt:{
      type:Date,
      default:Date.now

    },



},{
    timestamps:true
})

const userMemory= mongoose.model("usermemory",userMemorySchema)
export default userMemory