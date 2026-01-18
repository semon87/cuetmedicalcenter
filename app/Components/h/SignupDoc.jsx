"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  User,
  Mail,
  Lock,
  Briefcase,
  GraduationCap,
  Image as ImageIcon,
} from "lucide-react";
import Link from "next/link";
import axios from "axios";

const SignupDoc = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [qualification, setQualification] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("gender", gender);
    formData.append("speciality", speciality);
    formData.append("qualification", qualification);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("photo", photo);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/signup/doctor",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.data.success) {
        alert("Doctor registered successfully");
        // Optionally, redirect to login page or home
      }
    } catch (error) {
      alert(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F7F3]">
      <div className="container mx-auto p-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 items-center max-w-6xl mx-auto">
          {/* Sign Up Form */}
          <div className="bg-white border border-slate-300 rounded-2xl p-8 shadow-lg w-full max-w-md mx-auto">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">
                  Doctor Sign Up
                </h1>
                <p className="text-slate-600 mt-4">
                  Create your account to join CUET Medical Center as a doctor.
                </p>
              </div>

              {/* First Name */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  First Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    name="firstName"
                    required
                    placeholder="Enter your first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Last Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    name="lastName"
                    required
                    placeholder="Enter your last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Gender */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Gender
                </Label>
                <select
                  name="gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Speciality */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Speciality
                </Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    name="speciality"
                    required
                    placeholder="Enter your speciality"
                    value={speciality}
                    onChange={(e) => setSpeciality(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Qualification */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Qualification
                </Label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    name="qualification"
                    required
                    placeholder="Enter your qualification"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

            

              {/* Terms and Conditions */}
              <div className="flex items-center">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-slate-900">
                  I agree to the{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Terms and Conditions
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  variant="default"
                  className="w-full py-3 text-[15px] font-medium tracking-wide shadow-lg hover:bg-blue-700 transition-colors"
                  onClick={handleSubmit}
                >
                  Sign Up
                </Button>
              </div>

              {/* Login Link */}
              <p className="text-center text-sm text-slate-600 mt-4">
                Already have an account?
                <Link
                  href="/logindoc"
                  className="text-blue-600 font-medium hover:underline ml-1"
                >
                  Log in here
                </Link>
              </p>
            </div>
          </div>

          {/* Right Side - Illustration */}
          <div className="text-center space-y-6 max-lg:mt-8">
            <div className="mb-6">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Join as a <span className="text-blue-600">Doctor</span>
              </h2>
              <p className="text-lg text-slate-600">
                Serve patients with quality healthcare services and manage
                appointments easily.
              </p>
            </div>
            <img
              src="https://readymadeui.com/login-image.webp"
              alt="Doctor Sign up illustration"
              className="w-full max-lg:w-4/5 mx-auto rounded-lg"
            />
            <div className="flex justify-center space-x-4 mt-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm text-slate-600">Easy Registration</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Lock className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-slate-600">Secure Access</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Briefcase className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-sm text-slate-600">Professional Tools</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupDoc;
