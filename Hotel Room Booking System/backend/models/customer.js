import mongoose from 'mongoose';

const custSchema=new mongoose.Schema({
    id: Number,
    customerName: String,
    email: String,
    phone: Number,
    address: Number,
    idProofType: String
});
const Cust=mongoose.model('Customer',custSchema);

export default Cust;