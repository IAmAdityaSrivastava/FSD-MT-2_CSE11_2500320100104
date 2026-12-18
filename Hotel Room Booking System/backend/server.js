import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db.js';
import Room from './models/Room.js';
import Cust from './models/customer.js';
import Book from './models/booking.js';

dotenv.config();
connectDB();

const PORT=process.env.PORT||5000;

const app=express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hotel Room Booking API is running");
});

app.post("/api/rooms",async(req,res)=>{
    try {
        const {id,roomNumber,roomType,pricePerNight,capacity,amenities,status}=req.body;
        const room=await Room.create({id,roomNumber,roomType,pricePerNight,capacity,amenities,status});
        res.status(201).json({message:"Room added successfully",room});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message });
    }
});
app.get("/api/rooms",async(req,res)=>{
    try {
        const rooms=await Room.find();
        res.status(200).json({count: rooms.length,rooms});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.get('/api/rooms/:id',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message:"Invalid room ID"});
        }
        const room=await Room.findById(req.params.id);
        if(!room) {
            return res.status(404).json({ message:"Room not found"});
        }
        res.status(200).json({room});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.put('/api/rooms/:id',async(req,res)=>{
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({message:"Invalid room ID"});
        }
        const room=await Room.findByIdAndUpdate(req.params.id,req.body,);
        if(!room) {
            return res.status(404).json({message:"Room not found"});
        }
        res.status(200).json({message:"Room updated successfully",room});
    } catch(err) {
        res.status(500).json({ message:"Server error", err: err.message });
    }
});
app.delete('/api/rooms/:id',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid room ID" });
        }
        const room=await Room.findByIdAndDelete(req.params.id);
        if(!room) {
            return res.status(404).json({ message: "Room not found" });
        }
        res.status(200).json({message:"Room deleted successfully",room});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message});
    }
});

app.post("/api/customers",async(req,res)=>{
    try {
        const {id,customerName,email,phone,address,idProofType}=req.body;
        const cust=await Room.create({id,customerName,email,phone,address,idProofType});
        res.status(201).json({message:"Customer added successfully",cust});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message });
    }
});
app.get("/api/customers",async(req,res)=>{
    try {
        const cust=await Cust.find();
        res.status(200).json({count: cust.length,cust});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.get('/api/customers/:id',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message:"Invalid customer ID"});
        }
        const cust=await Cust.findById(req.params.id);
        if(!cust) {
            return res.status(404).json({ message:"Customer not found"});
        }
        res.status(200).json({cust});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.put('/api/customers/:id',async(req,res)=>{
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({message:"Invalid customer ID"});
        }
        const cust=await Room.findByIdAndUpdate(req.params.id,req.body,);
        if(!cust) {
            return res.status(404).json({message:"Customer not found"});
        }
        res.status(200).json({message:"Customer updated successfully",cust});
    } catch(err) {
        res.status(500).json({ message:"Server error", err: err.message });
    }
});
app.delete('/api/customers/:id',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid customer ID" });
        }
        const cust=await Cust.findByIdAndDelete(req.params.id);
        if(!cust) {
            return res.status(404).json({ message: "Customer not found" });
        }
        res.status(200).json({message:"Customer deleted successfully",cust});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message});
    }
});

app.post("/api/bookings",async(req,res)=>{
    try {
        const {id,customerId,roomId,checkInDate,checkOutDate,numberOfGuests,totalAmount,bookingStatus,bookingDate}=req.body;
        const booking=await Book.create({id,customerId,roomId,checkInDate,checkOutDate,numberOfGuests,totalAmount,bookingStatus,bookingDate});
        res.status(201).json({message:"Booking added successfully",booking});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message });
    }
});
app.get("/api/bookings",async(req,res)=>{
    try {
        const booking=await Book.find();
        res.status(200).json({count: booking.length,booking});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.get('/api/bookings/:id',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message:"Invalid booking ID"});
        }
        const booking=await Book.findById(req.params.id);
        if(!booking) {
            return res.status(404).json({ message:"Booking not found"});
        }
        res.status(200).json({booking});
    } catch(err) {
        res.status(500).json({message:"Server error",err: err.message });
    }
});
app.get('/api/bookings/customer/:customerId',async(req,res)=>{
    try {
        if (!mongoose.isValidObjectId(req.params.customerId)) {
            return res.status(400).json({message:"Invalid booking ID"});
        }
        const booking=await Book.findByIdAndUpdate(req.params.customerId,req.body,);
        if(!book) {
            return res.status(404).json({message:"Customer not found"});
        }
        res.status(200).json({message:"Customer updated successfully",book});
    } catch(err) {
        res.status(500).json({ message:"Server error", err: err.message });
    }
});
app.put('/api/bookings/:id/cancel',async(req,res)=>{
    try {
        if(!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid customer ID" });
        }
        const cust=await Cust.findByIdAndDelete(req.params.id);
        if(!cust) {
            return res.status(404).json({ message: "Customer not found" });
        }
        res.status(200).json({message:"Customer deleted successfully",cust});
    } catch(err) {
        res.status(500).json({ message:"Server error",err: err.message});
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});