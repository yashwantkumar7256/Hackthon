import userModel from "../models/user.model.js";
import { genrateToken } from "../util/auth.util.js";
import bcrypt from "bcrypt"
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "name,email,password is required",
      });
    }

    const isExist = await userModel.findOne({ email });
    if (isExist) {
      return res.status(400).json({
        message: "user already exist",
      });
    }

    const user = await userModel.create({
      name,
      email,
      password: await bcrypt.hash(password,12)
    });

    return res.status(201).json({
        message:{
            message:"user created successfulluy",
            name:user.name,
            email:user.email
        }
    });
  } catch (err) {
    console.log(err);
  }
};





export const login = async (req,res)=>{

    const {email,password}=req.body;


    if(!email || !password){
        return res.status(400).json({
            message:"email and password is required"

        })
    }

    const user= await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"email or password is wrong"
        })
    }
        const isValid= await bcrypt.compare(password,user.password)

        if(!isValid){
            return res.status(400).json({
                message:"email or password invalid"
            })

        }

        const {accessToken,refreshToken}= await genrateToken({userId:user._id})

        user.refreshToken=refreshToken;
        await user.save()

        res.cookie("refreshToken",refreshToken);

 return res.status(200).json({
            message: "Logged in successfully",
            data: {
                name: user.name,
                email: user.email,
                mob: user.mob
            },
            accessToken
        });



    }
