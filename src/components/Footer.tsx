"use client";

import Link from "next/link";
import { FacebookIcon, LinkedinIcon, TwitterIcon, Youtube} from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-32 w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold mb-2">NexPrep</h2>
          <p className="text-sm text-gray-400">
            Your AI-powered companion for smart and structured online interviews.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-3 ">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300 list-none">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/interviews" className="hover:text-white">Interviews</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <div className=" flex gap-2 flex-col">
          <p className="text-sm text-gray-400">Email: support@nexprep.com</p>
          <p className="text-sm text-gray-400">Phone: +977 98xxxxxxxx</p>
          <p className="text-sm text-gray-400">Location: Kathmandu, Nepal</p>
          </div>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <Link href="#" aria-label="Facebook" className="hover:text-blue-900"><FacebookIcon /></Link>
            <Link href="#" aria-label="Twitter" className="hover:text-blue-300"><TwitterIcon /></Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-blue-500"><LinkedinIcon /></Link>
            <Link href="#" aria-label="Instagram" className="hover:text-red-500"><Youtube /></Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} NexPrep. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
