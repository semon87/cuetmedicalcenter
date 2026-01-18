import Doctor from "../models/doctor.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

export const doctorSignupHandler = async (req, res, next) => {
  try {
    const {
      firstName,
      lastName,
      gender,
      speciality,
      qualification,
      email,
      password,
    } = req.body;
    // const photo = req.file; // multer will handle the file upload
    if (
      !firstName ||
      !lastName ||
      !gender ||
      !speciality ||
      !qualification ||
      !email ||
      !password
    ) {
      const error = new Error("All fields are required");
      error.statusCode = 400;
      return next(error);
    }
    const user = await Doctor.find({ email });
    //console.log(user);
    if (user.length > 0) {
      const error = new Error("User already exists");
      error.statusCode = 400;
      return next(error);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    if (!hashedPassword) {
      const error = new Error("Error hashing password");
      error.statusCode = 500;
      return next(error);
    }
    // const filePath = `uploads/${req.file.filename}`;
    // Create a new doctor instance
    const doctor = new Doctor({
      firstName,
      lastName,
      gender,
      speciality,
      qualification,
      email,
      password: hashedPassword,
    });
    await doctor.save();
    const token = generateToken(doctor._id, "doctor", res);
    res.status(201).json({
      success: true,
      message: "Doctor registered successfully",
      token,
    });
  } catch (err) {
    next(err);
  }
};

export const doctorLoginHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await Doctor.find({ email });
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
    const token = generateToken(user[0]._id, "doctor", res);
    res.status(200).json({
      success: true,
      message: "Doctor logged in successfully",
      token,
    });
  } catch (err) {
    next(err);
  }
};
