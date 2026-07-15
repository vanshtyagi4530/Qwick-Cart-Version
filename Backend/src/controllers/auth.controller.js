import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import OTP from "../services/otp.service.js";
import otpModel from "../models/otp.model.js";
import { sendRegistrationMail } from "../services/email.service.js";

export const registerController = async function (req, res) {
    let { name, email, password } = req.body;

    let alreadyExist = await userModel.findOne({ email });

    if (alreadyExist) {
        return res.status(409).json({
            message: "User already exists"
        })
    }

    try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password, salt);
        let registeredUser = await userModel.create({
            name,
            email,
            password: hash,
        });

        const generatedOTP = OTP();
        const hashedOTP = bcrypt.hashSync(generatedOTP, salt);

        const otpDB = await otpModel.create({
            user: registeredUser._id,
            otp: hashedOTP,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        })

        res.cookie("userId", registeredUser._id);

        await sendRegistrationMail(registeredUser.email, generatedOTP);

        res.status(201).json({
            message: "OTP sent to mail"
        })

    } catch (err) {
        return res.status(500).json({
            message: "Some error occurred!",
            error: err.stack
        });
    }
}

export const verifyOTP = async function (req, res) {
    try {
        let userID = req.cookies.userId;
        let enteredOTP = req.body.otp;

        // Validate inputs
        if (!userID) {
            return res.status(400).json({
                message: "User ID not found in cookies"
            });
        }

        if (!enteredOTP) {
            return res.status(400).json({
                message: "OTP is required"
            });
        }

        let user = await userModel.findOne({ _id: userID });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        let OTPDetails = await otpModel.findOne({
            user: userID
        });

        if (!OTPDetails) {
            return res.status(404).json({
                message: "OTP details not found"
            });
        }

        let hashedOTP = OTPDetails.otp;

        // IMPORTANT: await the bcrypt.compare() function
        const isOTPValid = await bcrypt.compare(enteredOTP, hashedOTP);

        if (isOTPValid) {
            user.isVerified = true;
            await user.save();

            let token = jwt.sign({
                _id: user._id,
                userEmail: user.email,
                userName:user.name,
                role: user.role,
            }, process.env.JWT_SECRET);

            res.cookie("token", token);
            res.clearCookie("userId");

            return res.status(201).json({
                message: "User registered successfully",
                userDetails: user
            });
        } else {
            return res.status(401).json({
                message: "Invalid OTP"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: "Error verifying OTP",
            error: err.message
        });
    }
}

export const loginController = async (req, res) => {

    const { email, password } = req.body;

    const isUser = await userModel.findOne({ email });

    if (!isUser) {
        return res.status(404).json({
            message: "User not found! Please register first"
        });
    }

    const isPass = await bcrypt.compare(
        password,
        isUser.password
    );

    if (!isPass) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign(
        {
            _id: isUser._id,
            userEmail: isUser.email,
            userName:isUser.name,
            role: isUser.role,
        },
        process.env.JWT_SECRET
    );

    res.cookie("token", token);

    return res.status(200).json({
        message: "User logged in successfully",
        user:isUser
    });

};

export const logoutController = async function (req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Logged out successfully"
    })
}

export const getAllUsers = async function (req, res) {
    let allUsers = await userModel.find({});
    res.status(200).json({
        message: "Users fetched successfully!",
        users: allUsers
    })
}

export const getCurrentUser = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            user: req.user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};