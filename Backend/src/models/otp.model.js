import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    otp: {
        type: String,
        required: true
    },

    expiresAt: {
        type: Date,
        required: true,
        // TTL Index
        expires: 0
    }

},);

const otpModel =
    mongoose.model(
        "otp",
        otpSchema
    );

export default otpModel;