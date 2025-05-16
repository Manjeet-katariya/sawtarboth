import React, { useState, useEffect } from "react";
import { FaHeadset, FaBars, FaTimes, IoIosPerson, FaUserTie } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import QuoteModal from "../modal/QuoteModal";

const navItems = [
  {
    title: "Interior Design",
    dropdown: [
      { title: "Home Interiors", path: "/interior-services/home", img: "https://ecomplugin-upload.s3.us-east-1.amazonaws.com/10678b0a-da47-42d9-8712-272553f09f42.webp" },
      { title: "Modular Kitchen", path: "/interior-services/kitchen" },
      { title: "Bedroom", path: "/interior-services/bedroom" },
    ],
  },
  {
    title: "E-commerce Interiors",
    dropdown: [
      { title: "Furniture", path: "/ecommerce/furniture" },
      { title: "Decor", path: "/ecommerce/decor" },
      { title: "Lighting", path: "/ecommerce/lighting" },
    ],
  },
  {
    title: "AI Designs",
    dropdown: [
      {
        title: "AI Room Planner",
        path: "/ai/room-planner",
        desc: "Instantly plan your dream room layout with AI.",
        img: "https://ecomplugin-upload.s3.us-east-1.amazonaws.com/10678b0a-da47-42d9-8712-272553f09f42.webp",
      },
      {
        title: "AI Furniture Suggestions",
        path: "/ai/furniture",
        desc: "Get smart furniture recommendations tailored to your style.",
        img: "https://ecomplugin-upload.s3.us-east-1.amazonaws.com/10678b0a-da47-42d9-8712-272553f09f42.webp",
      },
      {
        title: "AI Interior Calculator",
        path: "/ai/interior-calculator",
        desc: "Estimate your interior cost using our AI-powered calculator.",
        img: "https://ecomplugin-upload.s3.us-east-1.amazonaws.com/10678b0a-da47-42d9-8712-272553f09f42.webp",
      },
    ],
  },
  {
    title: "Find Professionals",
    dropdown: [
      { title: "Find Designers", path: "/freelancers/designers" },
      { title: "Post a Project", path: "/freelancers/post-project" },
    ],
  },
];

const supportLinks = [
  { label: "Raise Issue", path: "/support/raise-issue" },
  { label: "My Issues", path: "/support/my-issues" },
  { label: "Contact Us", path: "/support/contact" },
  { label: "FAQ", path: "/support/faq" },
];

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [supportDropdown, setSupportDropdown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  // Debounced scroll handler for performance
  useEffect(() => {
    let timeout;
    const handleScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setScrolled(window.scrollY > 50);
      }, 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) {
        setActiveDropdown(null);
        setSupportDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOpenModal = () => {
    setIsMobileOpen(false);
    setIsModalOpen(true);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 font-poppins transition-all duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-lg shadow-xl"
          : "bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
        >
          <Link to="/" className="flex items-center gap-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-yellow-500">
              SAWTAR
            </span>
          </Link>
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-base font-medium text-white">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              className="relative dropdown-container"
              whileHover={{ scale: 1.03 }}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div
                className="flex items-center gap-1.5 hover:text-primary cursor-pointer py-2 transition-colors duration-200"
                onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
                onClick={() =>
                  item.dropdown &&
                  setActiveDropdown(activeDropdown === index ? null : index)
                }
              >
                <span>{item.title}</span>
                {item.dropdown && (
                  <svg
                    className={`w-4 h-4 mt-0.5 transition-transform duration-200 ${
                      activeDropdown === index ? "rotate-180 text-primary" : ""
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.292l3.71-4.06a.75.75 0 111.08 1.04l-4.25 4.65a.75.75 0 01-1.08 0l-4.25-4.65a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <AnimatePresence>
                {item.dropdown && activeDropdown === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-12 left-0 bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl py-4 px-5 w-80 z-50 border border-gray-100/50"
                  >
                    {item.dropdown.map((drop, idx) => (
                      <Link
                        key={idx}
                        to={drop.path}
                        onClick={() => setActiveDropdown(null)}
                        className="block hover:bg-gray-100/50 rounded-lg p-3 transition-colors duration-150"
                      >
                        {drop.img ? (
                          <div className="flex gap-3 items-center">
                            <img
                              src={drop.img}
                              alt={drop.title}
                              className="w-14 h-14 object-cover rounded-md"
                            />
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-800 text-sm">
                                {drop.title}
                              </span>
                              <span className="text-xs text-gray-500 mt-1">
                                {drop.desc}
                              </span>
                              <span className="text-xs text-primary font-medium mt-2 hover:underline">
                                Try Now
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-700 font-medium">
                            {drop.title}
                          </span>
                        )}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          ))}
          <li className="relative dropdown-container">
            <div
              className="flex items-center gap-1.5 hover:text-primary cursor-pointer py-2 transition-colors duration-200"
              onMouseEnter={() => setSupportDropdown(true)}
              onMouseLeave={() => setSupportDropdown(false)}
            >
              <FaHeadset className="text-lg" />
              <span>Support</span>
            </div>
            <AnimatePresence>
              {supportDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute top-12 right-0 bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl py-4 px-5 w-52 z-50 border border-gray-100/50"
                >
                  {supportLinks.map((link, i) => (
                    <Link
                      key={i}
                      to={link.path}
                      className="block py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-gray-100/50 rounded-lg px-3 transition-colors duration-150"
                      onClick={() => setSupportDropdown(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Desktop Buttons & Auth */}
        <div className="flex items-center gap-3 lg:gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.02, 1], transition: { repeat: Infinity, duration: 1.5 } }}
            className="hidden lg:flex bg-gradient-to-r from-primary to-yellow-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            onClick={handleOpenModal}
          >
            Get Quote
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.02, 1], transition: { repeat: Infinity, duration: 1.5 } }}
            className="hidden lg:flex bg-gradient-to-r from-primary to-yellow-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            onClick={() => navigate("/sawtar/consultation")}
          >
            Book Consultation
          </motion.button>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            <Link
              to="/sawtar/login"
              className="flex items-center gap-1.5 text-white hover:text-primary transition-colors duration-200"
            >
              <IoIosPerson className="text-xl" />
              <span className="hidden lg:inline text-sm font-medium">Sign In</span>
            </Link>
            <AnimatePresence>
              {scrolled && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                  className="absolute top-10 right-0 bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl py-3 px-4 w-52 z-50 border border-gray-100/50 group-hover:block hidden"
                >
                  <Link
                    to="/sawtar/pro-login"
                    className="flex items-center gap-2 text-gray-700 hover:text-primary py-2.5 text-sm transition-colors duration-150"
                  >
                    <FaUserTie className="text-lg" />
                    <span>Sign In as Pro</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          <motion.div
            whileTap={{ scale: 0.9 }}
            className="lg:hidden cursor-pointer p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? (
              <FaTimes size={26} className="text-white" />
            ) : (
              <FaBars size={26} className="text-white" />
            )}
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-gradient-to-b from-gray-900/95 to-gray-800/95 backdrop-blur-lg shadow-2xl"
          >
            <div className="px-4 py-6 space-y-5">
              {navItems.map((item, index) => (
                <div key={index} className="space-y-3 dropdown-container">
                  <div
                    className="flex justify-between items-center text-white hover:text-primary text-lg font-semibold py-3"
                    onClick={() =>
                      item.dropdown
                        ? setActiveDropdown((prev) =>
                            prev === index ? null : index
                          )
                        : setIsMobileOpen(false)
                    }
                  >
                    <span>{item.title}</span>
                    {item.dropdown && (
                      <svg
                        className={`w-5 h-5 transition-transform duration-200 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </div>
                  {item.dropdown && activeDropdown === index && (
                    <div className="pl-6 space-y-2">
                      {item.dropdown.map((drop, idx) => (
                        <Link
                          key={idx}
                          to={drop.path}
                          className="block py-2.5 px-4 text-sm text-gray-200 hover:text-primary hover:bg-gray-700/50 rounded-lg transition-colors duration-150"
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {drop.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="dropdown-container">
                <div
                  className="flex justify-between items-center text-white hover:text-primary text-lg font-semibold py-3"
                  onClick={() => setSupportDropdown(!supportDropdown)}
                >
                  <div className="flex items-center gap-3">
                    <FaHeadset className="text-xl" />
                    <span>Customer Support</span>
                  </div>
                  <svg
                    className={`w-5 h-5 transition-transform duration-200 ${
                      supportDropdown ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {supportDropdown && (
                  <div className="pl-6 space-y-2">
                    {supportLinks.map((link, i) => (
                      <Link
                        key={i}
                        to={link.path}
                        className="block py-2.5 px-4 text-sm text-gray-200 hover:text-primary hover:bg-gray-700/50 rounded-lg transition-colors duration-150"
                        onClick={() => setIsMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-4 pt-4 border-t border-gray-700/50">
                <Link
                  to="/sawtar/login"
                  className="flex items-center gap-3 text-white hover:text-primary py-3 text-base font-medium transition-colors duration-150"
                  onClick={() => setIsMobileOpen(false)}
                >
                  <IoIosPerson className="text-xl" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/sawtar/pro-login"
                  className="flex items-center gap-3 text-white hover:text-primary py-3 text-base font-medium transition-colors duration-150"
                  onClick={() => setIsMobileOpen(false)}
                >
                  <FaUserTie className="text-xl" />
                  <span>Sign In as Pro</span>
                </Link>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-gradient-to-r from-primary to-yellow-600 text-white py-3.5 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 mt-4"
                onClick={handleOpenModal}
              >
                Get Quote
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-gradient-to-r from-primary to-yellow-600 text-white py-3.5 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={() => {
                  setIsMobileOpen(false);
                  navigate("/sawtar/consultation");
                }}
              >
                Book Free Consultation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quote Modal */}
      {isModalOpen && <QuoteModal onClose={() => setIsModalOpen(false)} />}
    </motion.nav>
  );
};

export default Navbar;