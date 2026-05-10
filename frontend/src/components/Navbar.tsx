"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <span className="text-white font-bold text-sm">ग्रा</span>
            </div>
            <span className="font-bold text-xl text-primary">GramMitra</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-gray-600 hover:text-primary transition">Features</Link>
            <Link href="#agents" className="text-sm text-gray-600 hover:text-primary transition">AI Agents</Link>
            <Link href="#regions" className="text-sm text-gray-600 hover:text-primary transition">Regions</Link>
            <Link href="#demo" className="text-sm text-gray-600 hover:text-primary transition">Demo</Link>
            <Link href="/dashboard" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition">
              Dashboard
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-4 space-y-2 bg-white border-b border-gray-100">
          <Link href="#features" className="block py-2 text-gray-600" onClick={() => setOpen(false)}>Features</Link>
          <Link href="#agents" className="block py-2 text-gray-600" onClick={() => setOpen(false)}>AI Agents</Link>
          <Link href="#regions" className="block py-2 text-gray-600" onClick={() => setOpen(false)}>Regions</Link>
          <Link href="/dashboard" className="block py-2 px-4 bg-primary text-white rounded-lg text-center" onClick={() => setOpen(false)}>Dashboard</Link>
        </div>
      )}
    </nav>
  );
}
