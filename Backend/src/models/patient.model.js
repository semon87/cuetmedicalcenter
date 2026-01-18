import mongoose from "mongoose";
import { Schema } from "mongoose";

const patientSchema = new Schema({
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
  age: {
    type: String,
    required: true,
    min: 0,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  patientType: {
    type: String,
    required: true,
    enum: ["Student", "Staff", "Faculty"],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending",
  },
  transactionId: {
    type: String,
  },
});

export default mongoose.model("Patient", patientSchema);
