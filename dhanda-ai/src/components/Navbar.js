'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="font-bold text-xl">
              Dhanda<span className="gradient-text"> AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">How It Works</a>
            <a href="#pricing" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">Pricing</a>
            <a href="#testimonials" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">Testimonials</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="text-gray-600 hover:text-purple-600 font-medium transition-colors px-4 py-2">
              Log in
            </Link>
            <Link href="/signup" className="btn-primary text-sm py-2">
              Get Started Free
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-gray-600 hover:text-purple-600 font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-purple-600 font-medium">How It Works</a>
              <a href="#pricing" className="text-gray-600 hover:text-purple-600 font-medium">Pricing</a>
              <a href="#testimonials" className="text-gray-600 hover:text-purple-600 font-medium">Testimonials</a>
              <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
                <Link href="/login" className="text-center py-2 text-gray-600 font-medium">Log in</Link>
                <Link href="/signup" className="btn-primary text-center text-sm">Get Started Free</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
