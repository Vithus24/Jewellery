'use client'
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-white shadow-md z-50 py-4 px-4 sm:px-6 flex justify-between items-center">
      <Link href="/">
        <Image
          src="/images/logo.png"
          alt="Jewelry Store"
          width={120}
          height={40}
          className="w-auto h-8 sm:h-10"
        />
      </Link>
      <ul className="hidden md:flex space-x-4 lg:space-x-6">
        <li>
          <Link href="/" className="text-dark-purple hover:text-sky-blue text-sm lg:text-base">
            Home
          </Link>
        </li>
        <li>
          <Link href="/shop" className="text-dark-purple hover:text-sky-blue text-sm lg:text-base">
            Shop
          </Link>
        </li>
        <li>
          <Link href="/events" className="text-dark-purple hover:text-sky-blue text-sm lg:text-base">
            Events
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-dark-purple hover:text-sky-blue text-sm lg:text-base">
            Contact
          </Link>
        </li>
      </ul>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <input
          type="search"
          placeholder="Search..."
          className="border border-purple rounded px-2 py-1 text-sm w-24 sm:w-32 md:w-40"
        />
        <Image src="/images/cart-icon.png" alt="Cart" width={20} height={20} className="w-5 h-5" />
      </div>
      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex flex-col space-y-1"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className="w-6 h-0.5 bg-dark-purple"></span>
        <span className="w-6 h-0.5 bg-dark-purple"></span>
        <span className="w-6 h-0.5 bg-dark-purple"></span>
      </button>
      {isMobileMenuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-purple text-white shadow-md md:hidden">
          <li className="p-4">
            <Link href="/" className="hover:text-sky-blue">
              Home
            </Link>
          </li>
          <li className="p-4">
            <Link href="/shop" className="hover:text-sky-blue">
              Shop
            </Link>
          </li>
          <li className="p-4">
            <Link href="/events" className="hover:text-sky-blue">
              Events
            </Link>
          </li>
          <li className="p-4">
            <Link href="/contact" className="hover:text-sky-blue">
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}