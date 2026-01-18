"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";

const Login = () => {
  // Email animation states
  const emailPlaceholder = "Enter your email";
  const [emailDisplayedText, setEmailDisplayedText] = useState("");
  const [emailIndex, setEmailIndex] = useState(0);
  const [emailAnimationActive, setEmailAnimationActive] = useState(true);

  // Password animation states
  const passwordPlaceholder = "Enter your password";
  const [passwordDisplayedText, setPasswordDisplayedText] = useState("");
  const [passwordIndex, setPasswordIndex] = useState(0);
  const [passwordAnimationActive, setPasswordAnimationActive] = useState(true);

  // State for form data and loading/error
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Email animation effect
  useEffect(() => {
    if (!emailAnimationActive) return;

    const typeEmail = () => {
      if (emailIndex < emailPlaceholder.length) {
        setEmailDisplayedText(
          (prev) => prev + emailPlaceholder.charAt(emailIndex)
        );
        setEmailIndex(emailIndex + 1);
      } else {
        setTimeout(() => {
          setEmailDisplayedText("");
          setEmailIndex(0);
        }, 1000);
      }
    };

    const emailInterval = setInterval(typeEmail, 100);
    return () => clearInterval(emailInterval);
  }, [emailIndex, emailAnimationActive]);

  // Password animation effect
  useEffect(() => {
    if (!passwordAnimationActive) return;

    const typePassword = () => {
      if (passwordIndex < passwordPlaceholder.length) {
        setPasswordDisplayedText(
          (prev) => prev + passwordPlaceholder.charAt(passwordIndex)
        );
        setPasswordIndex(passwordIndex + 1);
      } else {
        setTimeout(() => {
          setPasswordDisplayedText("");
          setPasswordIndex(0);
        }, 1000);
      }
    };

    const passwordInterval = setInterval(typePassword, 100);
    return () => clearInterval(passwordInterval);
  }, [passwordIndex, passwordAnimationActive]);

  // Handle input focus - stop animation
  const handleEmailFocus = () => {
    setEmailAnimationActive(false);
    setEmailDisplayedText("");
  };

  const handlePasswordFocus = () => {
    setPasswordAnimationActive(false);
    setPasswordDisplayedText("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Make the API call to the backend for login
      const response = await axios.post(
        "http://localhost:8080/api/auth/signin/patient",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      // Handle the response (e.g., store the token in localStorage or cookies)
      const { token } = response.data;
      console.log("Login successful, token:", token);

      // Optionally store the token
      localStorage.setItem("token", token);

      // Redirect the user to the protected page or home page
      window.location.href = "/patient-dash"; // Change this URL to your desired location
    } catch (err) {
      setError("Invalid credentials or something went wrong");
      console.error("Login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F7F3]">
      <div className="container mx-auto p-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 items-center max-w-6xl mx-auto">
          {/* Login Form */}
          <div className="bg-white border border-slate-300 rounded-2xl p-8 shadow-lg w-full max-w-md mx-auto">
            <div className="space-y-6">
              <div>
                <div className="grid grid-cols-2 items-center">
                  <h1 className="text-3xl font-semibold text-slate-900">
                    Log In
                  </h1>
                </div>
                <p className="text-slate-600 mt-4">
                  Log in to your account and explore CUET Medical Center.
                </p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={handleEmailFocus}
                    className="w-full border border-slate-300 rounded-lg py-3 px-4 text-sm text-slate-900 outline-blue-600 placeholder-transparent"
                    placeholder=" "
                  />
                  {/* Animated placeholder */}
                  <span
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-opacity duration-500"
                    style={{
                      opacity:
                        emailAnimationActive && emailDisplayedText ? 1 : 0,
                    }}
                  >
                    {emailDisplayedText}
                  </span>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    name="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={handlePasswordFocus}
                    className="w-full border border-slate-300 rounded-lg py-3 px-4 text-sm text-slate-900 outline-blue-600 placeholder-transparent"
                    placeholder=" "
                  />
                  {/* Animated placeholder */}
                  <span
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-opacity duration-500"
                    style={{
                      opacity:
                        passwordAnimationActive && passwordDisplayedText
                          ? 1
                          : 0,
                    }}
                  >
                    {passwordDisplayedText}
                  </span>
                </div>
              </div>

              {/* Error message */}
              {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  variant="default"
                  className="w-full py-3 text-[15px] font-medium tracking-wide shadow-lg hover:bg-blue-700 transition-colors"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Log In"}
                </Button>
              </div>

              {/* Sign Up */}
              <p className="text-center text-sm text-slate-600 mt-4">
                Don't have an account?
                <Link
                  href="/signup/patient"
                  className="text-blue-600 font-medium hover:underline ml-1"
                >
                  Register here
                </Link>
              </p>
              <p className="text-center text-sm text-slate-600">
                <Link
                  href="/logindoc"
                  className="text-blue-600 font-medium hover:underline ml-1"
                >
                  Login as Doctor
                </Link>
              </p>
            </div>
          </div>

          <div className="text-center space-y-6 max-lg:mt-8">
            <img
              src="https://readymadeui.com/login-image.webp"
              alt="Login illustration"
              className="w-full max-lg:w-4/5 mx-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
