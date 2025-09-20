const mongoose = require('mongoose');

const DonationSchema = mongoose.Schema({
    email : {
        type : String
    },
    name : {
        type : String
    },
    dcategory : {
        type : String
    },
    payment : {
        type : String
    },
    trid : {
        type : String
    },
    stripePaymentId : {
        type : String
    },
    amount : {
        type : Number
    },
    date : {
        type : String
    },
    status : {
        type : String,
        default : 'pending'
    },
});

module.exports = mongoose.model("donation",DonationSchema);