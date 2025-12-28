import User from '../models/user.js';
import {z} from "zod";
import bcrypt from 'bcrypt';
import {generateTokenAndSaveInCookies} from '../jwt/token.js'

const userSchema=z.object({
    username:z.string().min(3,{message:"Username atleast 3 character long"}),
    email:z.string().email({message:"Invalid email address"}),
    password:z.string().min(6,{message:"Password atleast 6 character long"})
})


export const register=async(req,res)=>{

   try{
    const {username,email,password}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({message:"All feild are required"});
    }
 
    const validation=userSchema.safeParse({username,email,password});
    if(!validation.success){
       const errorMessage= validation.error.issues.map(err=>err.message);
        return res.status(400).json({message:errorMessage})
    }


    const user=await User.findOne({email})
    if(user){
        return res.status(400).json({message:"User already registered"})
    }

    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=new User({username,email,password:hashedPassword});
    await newUser.save();
    

    if(newUser){
         const token=await generateTokenAndSaveInCookies(newUser._id,res);
        res.status(201).json({message:"User registered successfully",newUser,token})
    }

   }catch(error){
        console.log(error);
        res.status(400).json({message:"Error occurring during SignUp"})
   }
}

export const login=async (req,res)=>{
    const {email,password}=req.body;
    try{

        if(!email || !password){
            return res.status(400).json({message:"All feild are required"});
        }

        const user=await User.findOne({email}).select("+password");
        if(!user || !(await bcrypt.compare(password,user.password))){
        return res.status(400).json({message:"Invalid email or password"});
        }
         const token=await generateTokenAndSaveInCookies(user._id,res);
        res.status(200).json({message:"User logged in sucessfully",user,token});



    }catch(error){
         console.log(error);
        res.status(400).json({message:"Error occurring during Login"})
    }
}

export const logout=(req,res)=>{
   try{
        res.clearCookie("jwt",{
            path:'/',
        })
        res.status(200).json({message:"User logged out successfully"});

   }catch(error){
      console.log(error);
        res.status(400).json({message:"Error occurring during Logout"})
   }
}


