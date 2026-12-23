
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()


export const genrateToken= async({userId})=>{
    try{
 const accessToken= jwt.sign({id:userId},process.env.ACCESS_TOKEN);

    const refreshToken= jwt.sign({id:userId},process.env.REFRESH_TOKEN,{expiresIn:'7d'});

  return { accessToken,refreshToken}
    }catch(err){
        console.log(err)
    }
}

export const verifyAccessToken= (token)=>{
      const decode= jwt.verify(token,process.env.ACCESS_TOKEN)
return decode

    }


    export const verifyRefreshToken= (token)=>{
        const decode=jwt.verify(token,process.env.REFRESH_TOKEN)

    return decode
    }