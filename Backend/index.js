import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import todoRoute from './routes/todoRoute.js'
import userRoute from './routes/userRoute.js'
import cors from "cors";
import cookieParser from 'cookie-parser';
dotenv.config();
const app = express()
const MONGODB_URL=process.env.MONGODB_URL;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin:process.env.FRONTEND_URL, // frontend URL
    credentials: true,              // allow cookies
    method:"GET,POST,PUT,DELETE",
    allowedHeaders:["Content-Type","Authorization"]
  })
);


//Database connection codes
async function ConnectDB()
{
try{
  await mongoose.connect(MONGODB_URL);
  console.log("Connected to MongoDB");

}catch(error){
  console.log(error);
}
}

ConnectDB();


app.use('/todo',todoRoute)
app.use('/user',userRoute);


const PORT=process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port on port ${PORT}`)
})