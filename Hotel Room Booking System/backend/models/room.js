import mongoose from 'mongoose';

const roomSchema=new mongoose.Schema({
    id: Number,
    roomNumber: String,
    roomType: String,
    pricePerNight: Number,
    capacity: Number,
    amenities: [String],
    status: String
});
const Room=mongoose.model('Room', roomSchema);

export default Room;