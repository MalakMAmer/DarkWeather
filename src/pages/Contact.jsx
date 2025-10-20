import React from "react";
import Nav from "../components/Nav";
import Footer from '../components/Footer'
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin } from "react-icons/si";



function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    reset(); // Clears form after successful submit
  };

  return (
    <>
      <div className="bg-[var(--primary-bg)] h-fit md:h-screen relative p-10 ">
        <Nav />
        <div
          id="contactContent"
          className="flex flex-col lg:flex-row justify-center items-center lg:space-x-4 h-full py-10 pt-20 lg:py-0 gap-y-2 lg:gap-0"
        >
          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col justify-center border border-cyan-200 rounded-lg lg:w-120 p-10 space-y-3"
            noValidate
            data-aos="fade-up" data-aos-delay="100"
          >
            <h1 className="text-3xl text-start pb-2">Contact Us!</h1>
            <p className="text-white/70">If you have any questions, <span>you can fill this form:</span></p>

            {/* Name Input */}
            <div>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all hover:-translate-y-0.5 focus:-translate-y-1 cursor-pointer"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all hover:-translate-y-0.5 focus:-translate-y-1 cursor-pointer"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message Input */}
            <div>
              <textarea
                placeholder="Your comment"
                rows="4"
                className="w-full h-15 max-h-20 min-h-10 px-4 py-2 rounded-lg bg-[var(--gray-cyan-darkest)] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] transition-all hover:-translate-y-0.5 focus:-translate-y-1 cursor-pointer"
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters",
                  },
                })}
              />
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 bg-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/80 hover:shadow-cyan-400/10 transform hover:scale-105 hover:-translate-y-1 transition-all text-white py-2 rounded-lg font-semibold shadow-md cursor-pointer"
            >
              <Send size={18} /> Submit
            </button>
          </form>

          {/* Divider */}
          <div>
            <div className="lg:w-0.5 lg:h-100 bg-cyan-200"></div>
          </div>

          {/* SOCIALS */}
          <div className="bg-[var(--accent-cyan)] p-7 rounded-lg text-white flex flex-col " data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-2xl pb-5">Our Socials:</h3>
            <div
              id="icons"
              className="flex flex-col justify-center items-start space-y-3 text-white/90"
            >
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center  justify-center transform hover:scale-105 hover:opacity-80 transition-all"
              >
                <SiFacebook className="inline text-2xl mr-1"/> Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center  justify-center gap-2 transform hover:scale-105 hover:opacity-80 transition-all"
              >
                <SiInstagram className="inline text-2xl mr-1"/> Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center  justify-center gap-2 transform hover:scale-105 hover:opacity-80 transition-all"
              >
                <SiLinkedin className="inline text-2xl mr-1"/> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
    
  );
}

export default Contact;
