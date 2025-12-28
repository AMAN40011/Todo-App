import jwt from 'jsonwebtoken'
import User from '../models/user.js'

export const generateTokenAndSaveInCookies=async(userId,res)=>{
   const token= jwt.sign(
    {userId},
    process.env.JWT_SECRET_KEY,
    {expiresIn:"10d"}
)

    res.cookie("jwt",token,{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        path:"/",
         maxAge: 10 * 24 * 60 * 60 * 1000, // 10 days
    
    })
    await User.findByIdAndUpdate(userId,{token})
    return token;
}