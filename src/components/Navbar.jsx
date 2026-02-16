import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[color:--color-bg-main]/70 border-b border-[color:--color-border-main]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Squid</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="opacity-70 hover:opacity-100 transition-opacity font-medium">Home</a>
            <a href="#features" className="opacity-70 hover:opacity-100 transition-opacity font-medium">Features</a>
            <a href="#pricing" className="opacity-70 hover:opacity-100 transition-opacity font-medium">Pricing</a>
            <a href="#testimonials" className="opacity-70 hover:opacity-100 transition-opacity font-medium">Testimonials</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="hidden sm:flex">Login</Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary">Download Template</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
