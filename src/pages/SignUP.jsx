import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

import { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

import { ToastContainer, toast, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import emailjs from "emailjs-com";


function SignUP() {

  useEffect(() => {
      AOS.init({ duration: 1000, once: true });
    }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [flipped, setFlipped] = useState(true);
  const [loading, setLoading] = useState(false);

  const {
    register: registerSignIn,
    handleSubmit: handleSignInSubmit,
    formState: { errors: signInErrors },
  } = useForm();

  const {
    register: registerSignUp,
    handleSubmit: handleSignUpSubmit,
    formState: { errors: signUpErrors },
  } = useForm();


   
  const onSignInSubmit = (data) => {
    setLoading(true);
    emailjs
      .send(
        "service_megml8e",
        "template_kmu85p4", 
        {
          name: data.emailOrUsername,
          comment: `User ${data.emailOrUsername} just signed in.`,
        },
        "B-8HGLhhRdRlt7Q2-"
      )
      .then(() => {
        toast.success("Signed in successfully!");
      })
      .catch(() => {
        toast.error("Sign-in failed. Try again!");
      })
      .finally(() => setLoading(false));
  };

  const onSignUpSubmit = (data) => {
    setLoading(true);
    emailjs
      .send(
        "service_megml8e",
        "template_kmu85p4",
        {
          name: data.username,
          email: data.email,
          comment: `New user signed up: ${data.username} (${data.email})`,
        },
        "B-8HGLhhRdRlt7Q2-"
      )
      .then(() =>
        emailjs.send(
          "service_megml8e",
          "template_kmu85p4",
          {
            name: data.username,
            email: data.email,
            comment: "Welcome to DarkWeather!",
          },
          "B-8HGLhhRdRlt7Q2-"
        )
      )
      .then(() => {
        toast.success("Account created successfully!");
      })
      .catch(() => {
        toast.error("Sign-up failed. Try again!");
      })
      .finally(() => setLoading(false));
  };

  const togglePassword = () => setShowPassword(!showPassword);
  const flipForm = () => setFlipped(!flipped);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--gray-cyan-darkest)] via-[var(--gray-cyan-dark)] to-[var(--gray-cyan-darkest)] text-white px-4">
        <div className="relative w-full max-w-md h-[460px] perspective"  data-aos="fade-up"
      data-aos-delay="150">
          {/* Flip container */}
          <div
            className={`absolute w-full h-full transition-all duration-1000 [transform-style:preserve-3d] ${
              flipped ? "[transform:rotateY(180deg)]" : ""
            }`}
          >
            {/* Sign In Form */}
            <div className="absolute w-full h-full bg-white/10 backdrop-blur-3xl rounded-2xl flex flex-col justify-center shadow-2xl py-10 px-8 space-y-6 [backface-visibility:hidden]">
              <h1 className="text-3xl font-semibold text-center text-[var(--gray-100)]">
                Sign In
              </h1>

              <form onSubmit={handleSignInSubmit(onSignInSubmit)} className="space-y-4" noValidate>
                {/* Email or Username */}
                <div>
                  <label
                    htmlFor="emailOrUsername"
                    className="block text-md font-medium mb-1 text-[var(--light-blue)]/90"
                  >
                    Email or Username
                  </label>
                  <input
                    id="emailOrUsername"
                    type="text"
                    placeholder="Enter your email or username"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all"
                    {...registerSignIn("emailOrUsername", {
                      required: "Email or Username is required",
                      minLength: {
                        value: 8,
                        message: "Must be at least 8 characters",
                      },
                      validate: (value) => {
                        const emailRegex =
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                        const usernameRegex = /^[a-zA-Z0-9._]+$/;
                        if (value.includes("@")) {
                          return emailRegex.test(value) || "Enter a valid email";
                        } else {
                          return usernameRegex.test(value) || "Enter a valid username";
                        }
                      },
                    })}
                  />
                  {signInErrors.emailOrUsername && (
                    <p className="text-red-400 text-sm mt-1">
                      {signInErrors.emailOrUsername.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="relative">
                  <label
                    htmlFor="password"
                    className="block text-md font-medium mb-1 text-[var(--light-blue)]/90"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] pr-10 transition-all"
                    {...registerSignIn("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                      pattern: {
                        value: /^(?=.*[A-Z])(?=.*\d).+$/,
                        message: "Must contain uppercase and numbers",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={togglePassword}
                    className="absolute right-3 top-9 text-gray-400 hover:text-[var(--accent-cyan)] transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>

                  {signInErrors.password && (
                    <p className="text-red-400 text-sm mt-1">
                      {signInErrors.password.message}
                    </p>
                  )}
                </div>

                {/* Button */}
                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full bg-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/80 transition-all text-white py-2 rounded-lg font-semibold shadow-md hover:shadow-cyan-400/30 cursor-pointer ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Sending..." : "SignIn"}
                </button>
              </form>

              {/* Switch to Sign Up */}
              <div className="text-center text-sm text-[var(--light-blue)]">
                <div className="flex justify-center items-center space-x-2">
                  <p>New to DarkWeather?</p>
                  <button
                    onClick={flipForm}
                    className="text-[var(--accent-cyan)] hover:underline hover:text-[#3bc4ff] cursor-pointer"
                  >
                    Create an account
                  </button>
                </div>
              </div>
            </div>

            {/* Sign Up Form */}
            <div className="absolute w-full h-full bg-white/10 backdrop-blur-3xl rounded-2xl shadow-2xl py-10 flex flex-col justify-center px-10 space-y-2 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <h1 className="text-3xl font-semibold text-center text-[var(--gray-100)]">
                Sign Up
              </h1>

              <form onSubmit={handleSignUpSubmit(onSignUpSubmit)} className="space-y-3">
                <div>
                  <label className="block text-md font-medium mb-1 text-[var(--light-blue)]/90">
                    Username
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all"
                    {...registerSignUp("username", {
                      required: "Username is required",
                      minLength: { value: 4, message: "At least 4 characters" },
                      pattern: {
                        value: /^[a-zA-Z0-9._]+$/,
                        message: "Only letters, numbers, dots, and underscores allowed",
                      },
                    })}
                  />
                  {signUpErrors.username && (
                    <p className="text-red-400 text-sm">{signUpErrors.username.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-md font-medium mb-1 text-[var(--light-blue)]/90">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all"
                    {...registerSignUp("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {signUpErrors.email && (
                    <p className="text-red-400 text-sm mt-1">{signUpErrors.email.message}</p>
                  )}
                </div>

                <div className="relative">
                  <label className="block text-md font-medium mb-1 text-[var(--light-blue)]/90">
                    Password
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] pr-10 transition-all"
                    {...registerSignUp("password", {
                      required: "Password is required",
                      minLength: { value: 8, message: "At least 8 characters" },
                      pattern: {
                        value: /^(?=.*[A-Z])(?=.*\d).+$/,
                        message: "Must contain uppercase and a number",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={togglePassword}
                    className="absolute right-3 top-9 text-gray-400 hover:text-[var(--accent-cyan)] transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                  {signUpErrors.password && (
                    <p className="text-red-400 text-sm mt-1">{signUpErrors.password.message}</p>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full bg-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/80 transition-all text-white py-2 rounded-lg font-semibold shadow-md hover:shadow-cyan-400/30 cursor-pointer ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Sending..." : "SignUp"}
                </button>
              </form>

              <div className="text-center text-sm text-[var(--light-blue)]">
                <div className="flex justify-center items-center space-x-2">
                  <p>Already have an account?</p>
                  <button
                    onClick={flipForm}
                    className="text-[var(--accent-cyan)] hover:underline hover:text-[#3bc4ff] cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        limit={2}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Zoom}
      />

    </>
    
  );
}

export default SignUP;
