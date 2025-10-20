import React from 'react';
import { useNavigate } from 'react-router-dom';

function Button() {
  const navigate = useNavigate();

  return (
    <button
        onClick={() => navigate("/signup")}
        className="
          text-white 
          bg-gradient-to-r from-[var(--gray-cyan-dark)] to-[var(--gray-cyan)]
          px-8 py-2 
          rounded-xl 
          shadow-sm shadow-blue-200
          hover:shadow-md
          hover:brightness-110
          transition-all duration-300
          focus:outline-none
          cursor-pointer
        "
    >
      Sign Up
    </button>
  );
}

export default Button;
