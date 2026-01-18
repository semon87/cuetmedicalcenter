"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Calendar as CalendarIcon,
  User,
  Mail,
  Lock,
  Users,
  ChevronDown,
  UserCheck,
  AlertCircle,
  CheckCircle,
  CreditCard,
  ArrowRight,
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
  const [currentStep, setCurrentStep] = useState(1); // 1: Form, 2: Payment, 3: Registration
  const [dateOpen, setDateOpen] = useState(false);
  const [date, setDate] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'failed', 'cancelled'
  const [paymentId, setPaymentId] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    patientType: "",
    terms: false,
  });

  // Check for payment status on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get("payment_status");
    const step = urlParams.get("step");
    const id = urlParams.get("payment_id");

    // Load form data from sessionStorage if available
    const storedData = sessionStorage.getItem("signupFormData");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        setFormData({
          firstName: parsedData.firstName || "",
          lastName: parsedData.lastName || "",
          email: parsedData.email || "",
          password: parsedData.password || "",
          age: parsedData.age || "",
          gender: parsedData.gender || "",
          patientType: parsedData.patientType || "",
          terms: parsedData.terms || false,
        });
        if (parsedData.dateOfBirth) {
          setDate(new Date(parsedData.dateOfBirth));
        }
      } catch (error) {
        console.error("Error parsing stored form data:", error);
      }
    }

    if (status) {
      setPaymentStatus(status);
      setPaymentId(id);

      if (status === "success") {
        setCurrentStep(3);
      setSuccess(
          "Registration and Payment completed successfully! You can now log in."
        );
      } else if (status === "failed") {
        setCurrentStep(2);
        setError("Payment failed. Please try again.");
      } else if (status === "cancelled") {
        setCurrentStep(2);
        setError("Payment was cancelled. Please complete payment to register.");
      }

      // Clean URL
      window.history.replaceState({}, "", window.location.pathname);
    } else if (step && step === "3") {
      // Direct access to step 3 (from success page)
      setCurrentStep(3);
      setPaymentStatus("success");
      setSuccess(
        "Registration completed successfully! You can now log in."
      );
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age;
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setError("First name is required");
      return false;
    }
    if (!formData.lastName.trim()) {
      setError("Last name is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.password) {
      setError("Password is required");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    if (!date) {
      setError("Date of birth is required");
      return false;
    }
    if (!formData.gender) {
      setError("Gender is required");
      return false;
    }
    if (!formData.patientType) {
      setError("Patient type is required");
      return false;
    }
    if (!formData.terms) {
      setError("You must agree to the terms and conditions");
      return false;
    }

    const age = calculateAge(date);
    if (age < 0 || age > 150) {
      setError("Please enter a valid date of birth");
      return false;
    }

    return true;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (validateForm()) {
      setCurrentStep(2);
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      const submitData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        dateOfBirth: date?.toISOString().split("T")[0],
        gender: formData.gender,
        patientType: formData.patientType,
      };

      // Call signup endpoint which initiates payment
      const response = await fetch("http://localhost:8080/api/auth/signup/patient", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();
      console.log("Backend Response:", data); // Debug log

      if (!response.ok) {
        throw new Error(data.message || "Failed to initiate payment");
      }

      if (data.url) {
        // Redirect to payment gateway
        window.location.href = data.url;
      } else {
        console.error("Missing URL in data:", data); // Debug log
        throw new Error("Invalid payment URL received");
      }
    } catch (error) {
      console.error("Payment initiation error:", error);
      setError(error.message || "Failed to initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Deprecated: Registration is handled in handlePayment now
  const handleRegistration = async () => {
     // Just redirect to login
      window.location.href = "/login";
  };

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-4">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {step}
            </div>
            {step < 3 && (
              <div
                className={`w-12 h-0.5 ml-2 ${
                  step < currentStep ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-2 px-4">
        <span>Details</span>
        <span>Payment</span>
        <span>Register</span>
      </div>
    </div>
  );

  const renderFormStep = () => (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Sign Up - Step 1
        </h1>
        <p className="text-slate-600 mt-4">
          Fill in your details to create your account.
        </p>
      </div>

      {/* All form fields from original component */}
      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          First Name *
        </Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
            placeholder="Enter your first name"
            className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          Last Name *
        </Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
            placeholder="Enter your last name"
            className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          Email *
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="Enter your email"
            className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          Password *
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
            placeholder="Enter your password (min. 6 characters)"
            className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-900 outline-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Label htmlFor="date" className="text-sm font-medium text-slate-900">
          Date of Birth *
        </Label>
        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Button
                variant="outline"
                id="date"
                className="w-full justify-between font-normal border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-900 hover:bg-slate-50"
              >
                {date ? date.toLocaleDateString() : "Select date of birth"}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDate(date);
                setDateOpen(false);
              }}
              disabled={(date) =>
                date > new Date() || date < new Date("1900-01-01")
              }
            />
          </PopoverContent>
        </Popover>
        {date && (
          <p className="text-xs text-slate-500">
            Age: {calculateAge(date)} years old
          </p>
        )}
      </div>

      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          Gender *
        </Label>
        <div className="relative">
          <UserCheck className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Select
            value={formData.gender}
            onValueChange={(value) => handleSelectChange("gender", value)}
          >
            <SelectTrigger className="w-full border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-900 hover:bg-slate-50">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="block text-sm font-medium text-slate-900 mb-2">
          Patient Type *
        </Label>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Select
            value={formData.patientType}
            onValueChange={(value) => handleSelectChange("patientType", value)}
          >
            <SelectTrigger className="w-full border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-900 hover:bg-slate-50">
              <SelectValue placeholder="Select patient type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Student">Student</SelectItem>
              <SelectItem value="Staff">Staff</SelectItem>
              <SelectItem value="Faculty">Faculty</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-start">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          checked={formData.terms}
          onChange={handleInputChange}
          required
          className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 mt-0.5"
        />
        <label htmlFor="terms" className="ml-2 text-sm text-slate-900">
          I agree to the{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Terms and Conditions
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
        </label>
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          variant="default"
          className="w-full py-3 text-[15px] font-medium tracking-wide shadow-lg hover:bg-blue-700 transition-colors"
        >
          Continue to Payment
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </form>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Payment Required - Step 2
        </h1>
        <p className="text-slate-600 mt-4">
          Complete payment to activate your medical center account.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <CreditCard className="w-8 h-8 text-blue-600" />
          <div>
            <h3 className="font-medium text-slate-900">Registration Fee</h3>
            <p className="text-sm text-slate-600">
              One-time payment to activate your account
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border border-slate-200 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Registration Fee</span>
            <span className="font-medium text-slate-900">৳100.00</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-200 mt-2">
            <span className="font-medium text-slate-900">Total</span>
            <span className="font-bold text-lg text-slate-900">৳100.00</span>
          </div>
        </div>
      </div>

      <div className="pt-4 space-y-3">
        <Button
          onClick={handlePayment}
          disabled={loading}
          variant="default"
          className="w-full py-3 text-[15px] font-medium tracking-wide shadow-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </div>
          ) : (
            <>
              <CreditCard className="w-4 h-4 mr-2" />
              Proceed to Payment
            </>
          )}
        </Button>

        <Button
          onClick={() => setCurrentStep(1)}
          variant="outline"
          className="w-full py-3 text-[15px] font-medium"
        >
          Back to Form
        </Button>
      </div>
    </div>
  );

  const renderRegistrationStep = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Complete Registration - Step 3
        </h1>
        <p className="text-slate-600 mt-4">
          Payment successful! Complete your account registration.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-green-600" />
          <div>
            <h3 className="font-medium text-slate-900">Payment Confirmed</h3>
            <p className="text-sm text-slate-600">
              Your payment has been processed successfully
            </p>
            {paymentId && (
              <p className="text-xs text-slate-500 mt-1">
                Payment ID: {paymentId}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4">
      <div className="pt-4">
        <Button
          onClick={() => window.location.href = "/login"}
          variant="default"
          className="w-full py-3 text-[15px] font-medium tracking-wide shadow-lg hover:bg-blue-700 transition-colors"
        >
          Proceed to Login
        </Button>
      </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F7F3]">
      <div className="container mx-auto p-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 items-center max-w-6xl mx-auto">
          <div className="bg-white border border-slate-300 rounded-2xl p-8 shadow-lg w-full max-w-md mx-auto">
            {renderStepIndicator()}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 mb-6">
                <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2 mb-6">
                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            {currentStep === 1 && renderFormStep()}
            {currentStep === 2 && renderPaymentStep()}
            {currentStep === 3 && renderRegistrationStep()}

            <p className="text-center text-sm text-slate-600 mt-6">
              Already have an account?
              <Link
                href="/login"
                className="text-blue-600 font-medium hover:underline ml-1"
              >
                Log in here
              </Link>
            </p>
          </div>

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
              src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Medical center illustration"
              className="w-full max-lg:w-4/5 mx-auto rounded-lg"
            />
            <div className="flex justify-center space-x-4 mt-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm text-slate-600">Secure Payment</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-slate-600">Quick Registration</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CreditCard className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-sm text-slate-600">Easy Payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPatient;
