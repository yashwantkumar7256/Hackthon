import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

export const ConnectDB= async ()=>{
    try{
 const res=await mongoose.connect(process.env.MONGOURI)
 console.log("connected")
    }catch(err){
        console.log(err)
        process.exit(1)
        
    }
}