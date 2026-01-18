import mongoose from "mongoose";
import { Schema } from "mongoose";

const doctorSchema = new Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  speciality: {
    type: String,
    required: true,
    trim: true,
  },
  qualification: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  photo: {
    type: String,
    default: "https://cdn-icons-png.flaticon.com/512/387/387561.png",
    //required: true,
    trim: true,
  },
});

export default mongoose.model("Doctor", doctorSchema);
