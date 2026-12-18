import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db.js';
import Room from './models/Room.js';

dotenv.config();
connectDB();

const PORT=process.env.PORT||5000;

const app=express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hotel Room Booking API is running");
});

app.post("/api/rooms", async (req, res) => {
    try {
        const { roomNumber,roomType,pricePerNight,capacity,amenities,status}=req.body;
        const room=await Room.create({roomNumber,roomType,pricePerNight,capacity,amenities,status});
        res.status(201).json({message:"Room added successfully",room});
    } catch (err) {
        res.status(500).json({ message:"Server error",err: err.message });
    }
});
app.get('/api/rooms',async(req,res)=>{

});
app.get('/api/rooms/:id',async(req,res)=>{

});
app.put('/api/rooms /:id',async(req,res)=>{

});
app.delete('/api/rooms/:id',async(req,res)=>{

});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});