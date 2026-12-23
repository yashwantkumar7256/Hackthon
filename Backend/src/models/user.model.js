
import mongoose from "mongoose"

const userSchema= new mongoose.Schema({

    name:{
        type:String,
        minlength:3,
        maxlength:20,
        trim:true
    },
    password:{
        type:String,
        minlength:5,
        maxlength:110,

    },
    email:{
        type:String,
        unique:true,
        match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address"
    ]
    },
   refreshToken:{
        type:String
    }

},
{timeStamp:true})

const userModel= mongoose.model("user",userSchema);
export default userModel;