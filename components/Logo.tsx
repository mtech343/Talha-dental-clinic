
import React from 'react';
import { Link } from 'react-router-dom';

const Logo: React.FC = () => {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="relative">
        <svg 
          width="40" 
          height="40" 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="group-hover:rotate-12 transition-transform duration-300"
        >
          <path 
            d="M20 5C14 5 10 10 10 18C10 26 14 35 20 35C26 35 30 26 30 18C30 10 26 5 20 5Z" 
            className="fill-cyan-600" 
          />
          <path 
            d="M20 10C17 10 15 13 15 18C15 23 17 28 20 28C23 28 25 23 25 18C25 13 23 10 20 10Z" 
            className="fill-white" 
          />
          <circle cx="20" cy="18" r="4" className="fill-cyan-600" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold text-slate-800 leading-tight">Dr. Talha</span>
        <span className="text-xs font-semibold text-cyan-600 uppercase tracking-widest">Dental Clinic</span>
      </div>
    </Link>
  );
};

export default Logo;
