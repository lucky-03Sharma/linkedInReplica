import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/posts.routes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(postRoutes);
app.use(userRoutes);
app.use("/uploads",express.static("uploads"));

const start = async() =>{
    const connectDB = await mongoose.connect("mongodb+srv://Lucky_S:lucky1234@myclone.8hm4zal.mongodb.net/?appName=myClone");
    app.listen(8000 , ()=>{
        console.log("server is running on the port");
    })
}
start();