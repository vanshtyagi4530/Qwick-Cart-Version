import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 font-sans selection:bg-zinc-800 selection:text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">

        {/* --- TOP SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand & Description (Takes up more space on large screens) */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            {/* Minimalist Logo (Matches Navbar) */}
            <Link to="/" className="flex items-center gap-2 group shrink-0 outline-none mb-6 w-fit">
              <div className="h-8 w-8 bg-white text-zinc-900 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-500 ease-out">
                <span className="font-bold text-lg leading-none">Q</span>
              </div>
              <span className="text-xl font-black tracking-tight text-white leading-none">
                QwikCart.
              </span>
            </Link>

            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Discover quality products, lightning-fast delivery,
              and a seamless shopping experience all in one place. Your trusted digital storefront.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <FaFacebookF size={14} />, href: "#" },
                { icon: <FaInstagram size={14} />, href: "#" },
                { icon: <FaTwitter size={14} />, href: "#" },
                { icon: <FaLinkedinIn size={14} />, href: "#" },
                { icon: <FaGithub size={14} />, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-white hover:text-zinc-900 hover:border-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-6">
              Quick Links
            </h3>
            <div className="flex flex-col gap-4">
              {["Home", "Shop", "Cart", "Login"].map((link) => (
                <Link
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-zinc-400 text-sm font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-fit"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-6">
              Support
            </h3>
            <div className="flex flex-col gap-4">
              {[
                { name: "Contact Us", path: "/contact" },
                { name: "Returns", path: "/returns" },
                { name: "Privacy Policy", path: "/privacy" },
                { name: "Terms & Conditions", path: "/terms" },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-zinc-400 text-sm font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-6">
              Stay in the loop
            </h3>
            <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
              Subscribe to receive exclusive offers, updates,
              and new arrivals directly in your inbox.
            </p>

            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-white text-zinc-900 hover:bg-zinc-200 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="border-t border-zinc-800/80 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm text-center md:text-left font-medium">
            © {new Date().getFullYear()} QwikCart. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link
              to="/privacy"
              className="text-zinc-500 hover:text-white transition duration-300"
            >
              Privacy
            </Link>
            <div className="w-1 h-1 bg-zinc-800 rounded-full"></div>
            <Link
              to="/terms"
              className="text-zinc-500 hover:text-white transition duration-300"
            >
              Terms
            </Link>
            <div className="w-1 h-1 bg-zinc-800 rounded-full"></div>
            <Link
              to="/contact"
              className="text-zinc-500 hover:text-white transition duration-300"
            >
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;