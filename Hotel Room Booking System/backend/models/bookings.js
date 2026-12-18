import mongoose from 'mongoose';

const bookSchema=new mongoose.Schema({
    id: Number,
    customerId: String,
    roomId: String,
    checkInDate: Date,
    checkOutDate: Date,
    numberOfGuests: Number,
    totalAmount: Number,
    bookingStatus: String,
    bookingDate: Date
});
const Book=mongoose.model('Booking',bookSchema);

export default Book;