'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Book, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const tools = [
  { name: 'Word Counter', href: '/word-counter' },
  { name: 'Book Summary', href: '/book-summary' },
  { name: 'Genre Detector', href: '/genre-detector' },
  { name: 'Quote Generator', href: '/quote-generator' },
  { name: 'Reading Tracker', href: '/reading-tracker' },
  { name: 'Plagiarism Checker', href: '/plagiarism-checker' },
  { name: 'Book Name Gen', href: '/book-name-generator' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-navy h-16 flex items-center shadow-lg border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold font-serif flex items-center">
            <span className="text-white">📚 Book</span><span className="text-gold">Boss</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/" className={`${isActive('/') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            Home
          </Link>
          
          <div className="relative">
            <button 
              onMouseEnter={() => setDropdownOpen(true)}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center space-x-1 ${tools.some(t => isActive(t.href)) ? 'text-gold' : 'text-white hover:text-gold'} transition-colors cursor-pointer focus:outline-none`}
            >
              <span>Tools</span>
              <ChevronDown size={14} className={dropdownOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute top-full left-0 w-56 bg-white text-navy rounded-b-lg shadow-2xl py-2 mt-4 border border-gray-100"
                >
                  {tools.map((tool) => (
                    <Link 
                      key={tool.href}
                      href={tool.href}
                      className={`block px-4 py-2.5 text-sm ${isActive(tool.href) ? 'bg-gold/10 text-navy font-bold border-l-4 border-gold' : 'hover:bg-gray-50 hover:text-gold'} transition-colors`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {tool.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className={`${isActive('/about') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            About
          </Link>
          <Link href="/contact" className={`${isActive('/contact') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            Contact
          </Link>

          <div className="hidden lg:block">
            <div className="text-[10px] uppercase font-bold text-white/50 bg-white/10 px-3 py-1 rounded-full tracking-widest">
              No Registration Needed
            </div>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-light border-t border-gray-700 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 rounded-md hover:bg-gray-800">Home</Link>
              <div className="px-3 py-2 font-bold text-gold border-b border-gray-700 mb-1">Tools</div>
              {tools.map((tool) => (
                <Link 
                  key={tool.href} 
                  href={tool.href} 
                  className="block px-6 py-2 rounded-md hover:bg-gray-800 text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {tool.name}
                </Link>
              ))}
              <Link href="/about" className="block px-3 py-2 rounded-md hover:bg-gray-800">About</Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md hover:bg-gray-800">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
