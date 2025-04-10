"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Menu, X, UserCircle } from "lucide-react";
import { toast } from "sonner";

function Navbar({ user }: { user: User }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        dropdownButtonRef.current &&
        !dropdownButtonRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
    setIsDropdownOpen(false);
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout");
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      toast(data.message);
      window.location.reload()
    } catch (error) {
      console.log("failed logout", error);
      toast.error("failed logout");
    }
  };

  return (
    <>
      {/* Blur overlay when mobile menu is open */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 backdrop-blur-sm bg-black/30 z-40 md:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Navbar */}
      <nav className="shadow-md px-24 bg-gray-900 py-6 flex justify-between items-center relative z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" width={38} height={32} alt="Logo" />
          <h2 className="text-xl font-semibold text-white">
            Prep<span className="text-blue-800">Wise</span>
          </h2>
        </Link>

        {/* Nav Links (Desktop only) */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium list-none text-xl">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>

        {/* Desktop user icon */}
        <div className="hidden md:block relative">
          <UserCircle
            className="w-7 h-7 text-white cursor-pointer"
            onClick={toggleDropdown}
          />
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-700 text-white shadow-lg border rounded-md text-sm z-50">
              <div className="px-4 py-2 border-b">
                👋 Hello, {user?.name?.split(" ")[0] ?? "user"}
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden ml-4 text-gray-700 z-50"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Sheet Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-1/2 bg-white shadow-xl transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6 flex flex-col justify-between h-full">
          <div className="space-y-6">
            <Link href="/" onClick={toggleMobileMenu} className="block">
              Home
            </Link>
            <Link href="/about" onClick={toggleMobileMenu} className="block">
              About
            </Link>
            <Link href="/contact" onClick={toggleMobileMenu} className="block">
              Contact
            </Link>
          </div>

          {/* User dropdown in mobile */}
          <div className="border-t pt-4">
            <div className="flex items-center gap-2">
              <UserCircle className="w-6 h-6 text-gray-700" />
              <span className="text-sm font-medium">
                Hello, {user?.name?.split(" ")[0] ?? "user"}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="mt-2 text-left text-sm text-red-500 hover:underline"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
