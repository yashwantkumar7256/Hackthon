import mongoose from "mongoose";

const chatHistorySchema= new mongoose.Schema({

userId:{
    type:String,
    index:true,
    required:true

} ,
role:{
type:String,
enum:["user","assistant"],
required:true
} ,
message:{
    type:String,
    requied:true

}


},{
    timestamps:true
})

const chatHistory=mongoose.model("chatHistory",chatHistorySchema)
export default chatHistory