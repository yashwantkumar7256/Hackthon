import userModel from "../models/user.model.js";


export const register= async (req,res)=>{

    try{
        const {name,email,password}=req.body;
if(!name ||!email || !password){
    return res.status(400).json({
        message:"name,email,password is required"
    })
   
}

 const isExist= await userModel.findOne({email})
 if(isExist){
    return res.status(400).json({
        message:"user already exist"
    })
 }

 const user= await userModel.create({
    name,email,password
 })
 return res.status(201).json(user)

    }catch(err){
        console.log(err)
    }
}