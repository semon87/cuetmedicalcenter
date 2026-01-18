import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcrypt";
import Patient from "../models/patient.model.js";
import { calculateAge } from "../utils/calculateAge.js";
import SSLCommerzPayment from "sslcommerz-lts";
import { v4 as uuidv4 } from "uuid";
import { STORE_ID, STORE_PASSWORD, IS_LIVE } from "../config/env.js";

export const patientSignupHandler = async (req, res, next) => {
  console.log("!!! PATIENT SIGNUP HANDLER V2 CALLED !!!"); // Definitive Debug Log
  try {
    const {
      firstName,
      lastName,
      gender,
      email,
      password,
      patientType,
      dateOfBirth,
    } = req.body;
    const dateOfBirthObj = new Date(dateOfBirth);
    const age = calculateAge(dateOfBirthObj);
    const user = await Patient.findOne({ email });
    let patient;

    if (user) {
      if (user.paymentStatus === "Paid") {
        const error = new Error("User already exists");
        error.statusCode = 400;
        return next(error);
      }
      // If Pending or Failed, update existing user
      patient = user;
      patient.firstName = firstName;
      patient.lastName = lastName;
      patient.gender = gender;
      patient.password = await bcrypt.hash(password, 10);
      patient.patientType = patientType;
      patient.age = age;
       // Transaction ID will be updated below
    } else {
       // Create new user
       const hashedPassword = await bcrypt.hash(password, 10);
       patient = new Patient({
        firstName,
        lastName,
        gender,
        email,
        password: hashedPassword,
        patientType,
        age,
      });
    }

    // SSLCommerz Initialization
    // SSLCommerz Initialization
    // uuidv4 is imported at the top
    
    const transactionId = uuidv4();
    patient.transactionId = transactionId;
    patient.paymentStatus = "Pending";
    await patient.save();

    const data = {
        total_amount: 100, // Fixed registration fee for now, or dynamic
        currency: 'BDT',
        tran_id: transactionId,
        success_url: `http://localhost:8080/api/payment/success/${transactionId}`,
        fail_url: `http://localhost:8080/api/payment/fail/${transactionId}`,
        cancel_url: `http://localhost:8080/api/payment/cancel/${transactionId}`,
        ipn_url: `http://localhost:8080/api/payment/ipn`,
        shipping_method: 'Courier',
        product_name: 'Medical Center Registration',
        product_category: 'Healthcare',
        product_profile: 'general',
        cus_name: `${firstName} ${lastName}`,
        cus_email: email,
        cus_add1: 'Dhaka', // Default/Placeholder
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111', // Should ideally come from request
        cus_fax: '01711111111',
        ship_name: `${firstName} ${lastName}`,
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
    };

    const sslcz = new SSLCommerzPayment(STORE_ID, STORE_PASSWORD, IS_LIVE);
    // console.log("Initializing SSLCommerz with:", STORE_ID, IS_LIVE); // Debug log
    sslcz.init(data).then(apiResponse => {
        // console.log("SSLCommerz Response:", apiResponse); // Debug log
        if (apiResponse?.GatewayPageURL) {
            let GatewayPageURL = apiResponse.GatewayPageURL;
            res.status(200).json({
                success: true,
                message: "Redirecting to payment gateway",
                url: GatewayPageURL
            });
        } else {
             // Handle case where GatewayPageURL is missing (likely invalid credentials or session)
             console.error("SSLCommerz Init Failed (No URL):", apiResponse);
             return res.status(400).json({
                 success: false,
                 message: "Failed to initiate payment. Please try again.", 
                 error: apiResponse 
             });
        }
    }).catch(err => {
        console.error("SSLCommerz Init Error:", err);
        return res.status(500).json({
             success: false,
             message: "Payment initialization error",
             error: err.message
        });
    });

  } catch (err) {
    console.error("Signup Handler Error:", err);
    next(err);
  }
};

export const patientLoginHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await Patient.find({ email });
    if (user.length === 0) {
      const error = new Error("Invalid credentials");
      error.statusCode = 404;
      return next(error);
    }
    const isMatch = await bcrypt.compare(password, user[0].password);
    if (!isMatch) {
      const error = new Error("Invalid credentials");
      error.statusCode = 401;
      return next(error);
    }
    const token = generateToken(user[0]._id, "patient", res);
    res.status(200).json({
      success: true,
      message: "Patient logged in successfully",
      token,
    });
  } catch (err) {
    next(err);
  }
};
