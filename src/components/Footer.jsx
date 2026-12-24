"use client";
import Link from "next/link";
import Image from "next/image"; // ✅ ADD THIS
import { motion } from "framer-motion";
import { useState } from "react";
import Script from "next/script";

export default function Footer() {
  const [loadSDK, setLoadSDK] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const openEcommerce = () => {
    if (window.Ecommerce) {
      window.Ecommerce.open();
      return;
    }

    setLoadSDK(true);
  };
  return (
    <footer className="relative bg-white pt-24 pb-10 px-4 sm:px-6 font-sans overflow-hidden">
      {/* Premium Top Gradient Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#32a1d0] via-purple-400 to-[#92d050]"></div>

      {/* Subtle Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#32a1d0]/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#92d050]/5 rounded-full blur-[120px] pointer-events-none translate-y-1/3 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Column 1: Brand, About & Socials */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col items-start">
            <Link href="/" className="flex items-center mb-6">
              <Image
                src="/wakeup.webp"
                alt="WakeUp Solution"
                width={200}
                height={80}
                className="object-contain"
              />
            </Link>

            <p className="text-gray-500 leading-relaxed mb-8 max-w-sm text-sm font-medium">
              A premium digital agency specializing in high-performance web
              development, scalable e-commerce architectures, and data-driven
              SEO. We engineer digital experiences that drive measurable growth.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/wakeupsolution/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-transparent hover:bg-gradient-to-tr hover:from-purple-600 hover:via-pink-500 hover:to-orange-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11.5 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61589296780950"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.6 22.6 0 0014.3 3c-2.47 0-4.16 1.51-4.16 4.29V9.6H7.35v3.2h2.79V21h3.36z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/wakup-solution-064843405/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M5.2 3a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zM3.3 9h3.8v12H3.3zM9.4 9H13v1.64h.05a4.05 4.05 0 013.65-1.94c3.9 0 4.62 2.57 4.62 5.91V21h-3.8v-5.67c0-1.35-.02-3.09-1.88-3.09-1.89 0-2.18 1.47-2.18 2.99V21H9.4z" />
                </svg>
              </a>
            </div>
          </div>
          {/* Column 2: Quick Links */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-gray-900 font-extrabold text-sm mb-6 uppercase tracking-wider">
              Company
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-medium text-gray-500">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#32a1d0] transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-[#32a1d0] opacity-0 group-hover:opacity-100">
                    →
                  </span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#32a1d0] transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-[#32a1d0] opacity-0 group-hover:opacity-100">
                    →
                  </span>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#32a1d0] transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-[#32a1d0] opacity-0 group-hover:opacity-100">
                    →
                  </span>
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/package"
                  className="hover:text-[#92d050] transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-[#92d050] opacity-0 group-hover:opacity-100">
                    →
                  </span>
                  Packages
                </Link>
              </li>
              <button
                onClick={openEcommerce}
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-700 transition"
              >
                Open Ecommerce
              </button>
            </ul>
          </div>

          {/* Column 3: Contact & CTA */}
          <div className="md:col-span-8 lg:col-span-4 flex flex-col items-start md:items-end lg:items-start">
            <h4 className="text-gray-900 font-extrabold text-sm mb-6 uppercase tracking-wider">
              Get in Touch
            </h4>

            <ul className="flex flex-col gap-5 text-sm font-medium text-gray-500 mb-8 w-full">
              <li className="flex md:justify-end lg:justify-start">
                <a
                  href="mailto:wakupsolution@gmail.com"
                  className="flex items-center gap-3 hover:text-[#32a1d0] transition-colors group text-left"
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-[#32a1d0] transition-colors flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  wakupsolution@gmail.com
                </a>
              </li>

              <li className="flex md:justify-end lg:justify-start">
                <a
                  href="tel:+919944956709"
                  className="flex items-center gap-3 hover:text-[#92d050] transition-colors group text-left"
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-[#92d050] transition-colors flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 99449 56709
                </a>
              </li>
            </ul>

            <Link href="/contact" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto bg-gray-900 text-white font-bold py-3.5 px-8 rounded-xl transition-shadow shadow-md hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                Contact us today
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-center items-center gap-4 text-xs font-medium text-gray-400 text-center">
          <p>
            © {new Date().getFullYear()} WakeUp Solution. All rights reserved.
          </p>
        </div>
      </div>
      {loadSDK && (
      <Script
  id="ecommerce-sdk"
  src="https://eco-api.wakeupsolution.in/sdk/ecommerce.js"
data-store-key="pk_test_ibTC5AKBvCV-hSHufIm8I86n6VYpCjls4tSczL63g6A"
  strategy="afterInteractive"
  onLoad={() => {
    setSdkLoaded(true);

    const link = document.getElementById("open-store");

    if (link && window.Ecommerce) {
      link.href = window.Ecommerce.getStoreUrl();

      link.addEventListener("click", (event) => {
        event.preventDefault();
        window.Ecommerce.open();
      });
    }
  }}
/>
      )}
    </footer>
  );
}
