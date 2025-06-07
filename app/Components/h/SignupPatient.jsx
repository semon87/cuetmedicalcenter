"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Calendar as CalendarIcon,
  User,
  Mail,
  Lock,
  Users,
  ChevronDown,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

const SignupPatient = () => {
  const [dateOpen, setDateOpen] = useState(false);
  const [date, setDate] = useState(undefined);

  const [patientType, setPatientType] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F7F3]">
      <div className="container mx-auto p-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 items-center max-w-6xl mx-auto">
          {/* Sign Up Form */}
          <div className="bg-white border border-slate-300 rounded-2xl p-8 shadow-lg w-full max-w-md mx-auto">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">
                  Sign Up
                </h1>
                <p className="text-slate-600 mt-4">
                  Create your account to access CUET Medical Center.
                </p>
              </div>

              {/* First Name */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  First Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    name="firstName"
                    required
                    placeholder="Enter your first name"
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
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    name="lastName"
                    required
                    placeholder="Enter your last name"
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
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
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
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="Enter your password"
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Date of Birth */}
              <div className="flex flex-col gap-3">
                <Label
                  htmlFor="date"
                  className="text-sm font-medium text-slate-900"
                >
                  Date of Birth
                </Label>
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      
                      <Button
                        variant="outline"
                        id="date"
                        className="w-full justify-between font-normal border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-900 hover:bg-slate-50"
                      >
                        {date ? date.toLocaleDateString() : "Select date"}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-auto overflow-hidden p-0"
                    align="start"
                  >
                    <Calendar
                      mode="single"
                      selected={date}
                      captionLayout="dropdown"
                      onSelect={(date) => {
                        setDate(date);
                        setDateOpen(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Patient Type */}
              <div>
                <Label className="block text-sm font-medium text-slate-900 mb-2">
                  Patient Type
                </Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <Select value={patientType} onValueChange={setPatientType}>
                    <SelectTrigger className="w-full border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-900 hover:bg-slate-50">
                      <SelectValue placeholder="Select patient type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="staff">Staff</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                    </SelectContent>
                  </Select>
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
                >
                  Sign Up
                </Button>
              </div>

              {/* Login Link */}
              <p className="text-center text-sm text-slate-600 mt-4">
                Already have an account?
                <Link
                  href="/login"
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
                Join <span className="text-blue-600">CUET Medical Center</span>
              </h2>
              <p className="text-lg text-slate-600">
                Get access to quality healthcare services and manage your
                medical appointments easily.
              </p>
            </div>
            <img
              src="https://readymadeui.com/login-image.webp"
              alt="Sign up illustration"
              className="w-full max-lg:w-4/5 mx-auto rounded-lg"
            />
            <div className="flex justify-center space-x-4 mt-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-slate-600">Easy Registration</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-slate-600">Secure Access</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-slate-600">Quick Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPatient;
