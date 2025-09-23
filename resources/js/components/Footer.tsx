import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">HikmahMedical</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            FCPS & MRCP Online Coaching. Expert guidance, mock exams, and personalized feedback for medical professionals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#hero" className="hover:text-[#1e88c9] transition">Home</a></li>
            <li><a href="#courses" className="hover:text-[#1e88c9] transition">Courses</a></li>
            <li><a href="#instructors" className="hover:text-[#1e88c9] transition">Instructors</a></li>
            <li><a href="#schedule" className="hover:text-[#1e88c9] transition">Schedule</a></li>
            <li><a href="#contact" className="hover:text-[#1e88c9] transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact</h3>
          <p className="text-gray-400 text-sm">Email: info@hikmahmedical.com</p>
          <p className="text-gray-400 text-sm mt-1">Phone: +880 1737-226404</p>
          <div className="flex items-center gap-4 mt-5">
            <a href="#" className="p-3 rounded-full bg-gray-800 hover:bg-[#1e88c9] transition text-white flex items-center justify-center"><FaFacebookF /></a>
            <a href="#" className="p-3 rounded-full bg-gray-800 hover:bg-[#1e88c9] transition text-white flex items-center justify-center"><FaTwitter /></a>
            <a href="#" className="p-3 rounded-full bg-gray-800 hover:bg-[#1e88c9] transition text-white flex items-center justify-center"><FaInstagram /></a>
            <a href="#" className="p-3 rounded-full bg-gray-800 hover:bg-[#1e88c9] transition text-white flex items-center justify-center"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Subscription */}
<div>
  <h3 className="text-lg font-semibold text-white mb-2">Subscribe</h3>
  <p className="text-gray-400 text-xs mb-2">Get updates about FCPS & MRCP courses.</p>
  <form className="flex">
    <input
      type="email"
      placeholder="Email"
      className="w-40 p-3 border border-[#1e88c9] rounded-l-md text-gray-900 text-xs focus:outline-none focus:ring-1 focus:ring-[#1e88c9] placeholder-gray-400 transition"
    />
    <button
      type="submit"
      className="px-4 py-2 bg-[#00a6f4] text-white text-sm rounded-r-md hover:bg-[#0091db] transition font-semibold cursor-pointer"
    >
      Subscribe
    </button>
  </form>
</div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 mt-12 py-6 text-center text-gray-400 text-sm flex flex-col md:flex-row justify-center items-center gap-2">
        <span>© 2025 HikmahMedical. All rights reserved.</span>
        <span>Developed by <a href="https://github.com/nafiz-swe" target="_blank" className="text-[#1e88c9] hover:underline">Nafiz</a></span>
      </div>
    </footer>
  );
};

export default Footer;
