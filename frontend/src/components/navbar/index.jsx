import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaHeadset, FaUserTie } from "react-icons/fa";
import { IoIosPerson } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/20/solid";
import QuoteModal from "../modal/QuoteModal"; // Adjust path as needed
import { FaChevronDown } from 'react-icons/fa';
import { IoMdMail } from "react-icons/io";
const navItems = [
  {
    title: "Interior Design",
    dropdown: [
            { title: "Bedroom Designs", path: "/sawtar/interior/bedroom" }, 
      { title: "Modular Kitchen Designs", path: "/sawtar/interior/modular-kitchen" },
      { title: "Wardrobe Designs", path: "/sawtar/interior/wardrobe" },
      { title: "Bathroom Designs", path: "/sawtar/interior/bathroom" },
      { title: "Living Room Designs", path: "/sawtar/interior/living-room" },
          { title: "Study Room Designs", path: "/sawtar/interior/study-room" },
                  

    ],
  },
  {
    title: "E-commerce Interiors",
      path: "/sawtar/ecommerce/", // Added path

    dropdown: [
      { title: "Furniture", path: "/ecommerce/furniture" },
      { title: "Decor", path: "/ecommerce/decor" },
      { title: "Lighting", path: "/ecommerce/lighting" },
    ],
  },
  {
    title: "AI Designs",
          path: "/sawtar/designs", // Added path

    dropdown: [
      { title: "AI Room Planner", path: "/ai/room-planner" },
      { title: "AI Furniture Suggestions", path: "/ai/furniture" },
      { title: "AI Interior Calculator", path: "/ai/interior-calculator" },
    ],
  },
  {
  title: "Find Professionals",
  path: "/sawtar/freelancer", // Added path
  dropdown: [
    { title: "Plumber", path: "/freelancers/plumber" },
    { title: "Electrician", path: "/freelancers/electrician" },
    { title: "Maid", path: "/freelancers/maid" },
    { title: "Raj Mistri", path: "/freelancers/raj-mistri" },
    { title: "Carpenter", path: "/freelancers/carpenter" },
    { title: "Cleaner", path: "/freelancers/cleaner" },
    { title: "Driver", path: "/freelancers/driver" },
    { title: "Pandit Ji", path: "/freelancers/pandit-ji" },
    { title: "Painter", path: "/freelancers/painter" },
    { title: "Architecture", path: "/freelancers/architecture" },
    { title: "Designer", path: "/freelancers/designers" }, // already in your original list
    { title: "Sawtar LuxInterior", path: "/freelancers/luxinterior" },
    { title: "Cook", path: "/freelancers/cook" },
    { title: "Toilet Cleaner", path: "/freelancers/toilet-cleaner" },
    { title: "Event Planner", path: "/freelancers/event-planner" },
    { title: "Catering Services", path: "/freelancers/catering" },
    { title: "Academic Teachers", path: "/freelancers/teachers" },
    { title: "Baby Sitter", path: "/freelancers/baby-sitter" },
    { title: "Gardener", path: "/freelancers/gardener" },
    { title: "Post a Project", path: "/freelancers/post-project" } // already in your original list
  ],
},
  {
  title: "Magazines",
  path: "/sawtar/magazines", // Added path
 
}
,
  {
  title: "Culture",
  path: "/sawtar/freelancer", // Added path
 
}

];

const topLinks = [
  { label: "How It Works", path: "/sawtar/how-it-works" },
  { label: "Refer a Friend", path: "/refer" },
  { label: "Support", path: "/support" },
];

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpenModal = () => {
    setIsMobileOpen(false);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full z-50 font-sans sticky top-0">
      {/* Top Bar */}
      <div className="w-full bg-white border-b border-gray-200 z-40">
        <div className="flex justify-between items-center px-4 sm:px-6 py-2">
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600">
            {topLinks.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                className="hover:text-black-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
         <div className="flex gap-3 sm:gap-6 items-center text-gray-600 text-xs sm:text-sm">
  <Link
    to="/sawtar/login"
    className="flex items-center gap-1 sm:gap-2 border border-gray-200 p-1 sm:p-2 px-2 sm:px-3 rounded-md hover:text-black hover:border-indigo-200 font-medium text-xs sm:text-sm transition-colors"
  >
    <IoIosPerson className="text-sm sm:text-base" />
    <span>Sign In</span>
  </Link>
  
 
  
  <button
    className="hidden md:block 
               border border-gray-300 
               text-gray-600 
               rounded-md 
               px-4 sm:px-6 py-1 sm:py-2 
               text-xs sm:text-sm 
               font-medium 
               transition-colors 
               hover:bg-[#D26C44] 
               hover:text-white"
    onClick={() => navigate("/sawtar/consultation")}
  >
    Social networks
  </button>
   <button
    className="flex items-center gap-1 sm:gap-2
               bg-[#D26C44] text-white
               rounded-md 
               px-3 sm:px-4 py-1 sm:py-2
               text-xs sm:text-sm
               font-medium
               transition-colors
               hover:bg-[#c05a38]
               shadow-sm
               hover:shadow-md"
    onClick={() => navigate("/sawtar/subscribe")}
  >
    <IoMdMail className="text-sm sm:text-base" />
    <span>Subscribe</span>
  </button>
</div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="sticky top-0 w-full bg-white  z-50 border-b border-gray-100">
      <div className="flex justify-between items-center px-4 sm:px-6 ">
        {/* Logo */}
        <Link
          to="/sawtar"
          className="text-2xl font-bold sm:text-2xl font-bold text-gray-800"
          aria-label="SAWTAR Home"
        >
          SAWTAR
        </Link>

        {/* Nav Links (Desktop) */}
    <ul className="hidden md:flex gap-4 text-sm font-medium text-gray-700">
  {navItems.map((item, index) => (
    <li key={item.title} className="relative px-2 py-3 group">
      <div className="relative inline-block text-left">
        {item.path ? (
          <Link
            to={item.path}
            className="inline-flex items-center gap-1 hover:text-black transition cursor-pointer py-1 text-sm font-medium text-gray-700"
            aria-expanded="false"
            aria-haspopup="true"
          >
            {item.title}
            {item.dropdown && (
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 text-gray-400 transition-transform group-hover:rotate-180"
              />
            )}
          </Link>
        ) : (
          <button
            type="button"
            className="inline-flex items-center gap-1 hover:text-black transition cursor-pointer py-1 text-sm font-medium text-gray-700"
            aria-expanded="false"
            aria-haspopup="true"
          >
            {item.title}
            {item.dropdown && (
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 text-gray-400 transition-transform group-hover:rotate-180"
              />
            )}
          </button>
        )}

        {item.dropdown && (
          <div
            className="absolute left-0 z-10 mt-3 w-max max-w-[90vw] bg-white shadow-lg ring-1 ring-black/5 grid gap-2 auto-rows-fr opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out"
            style={{
              gridTemplateColumns: `repeat(${Math.min(
                3,
                Math.max(1, Math.ceil(item.dropdown.length / 4))
              )}, minmax(140px, 1fr))`,
            }}
            aria-labelledby={`${item.title}-dropdown`}
          >
            {item.dropdown.map((drop, idx) => (
              <Link
                key={`${drop.title}-${idx}`}
                to={drop.path}
                className="block max-w-[250px] py-2 px-4 text-sm text-gray-700 hover:bg-[#D26C44]/20 hover:text-gray-900 transition-colors"
              >
                {drop.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </li>
  ))}
</ul>


        {/* CTA & Hamburger */}
        <div className="flex items-center gap-4">
          <button
            className="hidden md:block bg-[#D26C44] rounded-md text-white px-5 py-2 text-sm font-medium shadow-md hover:bg-[#c05a34] transition-colors"
            onClick={() => navigate("/sawtar/consultation")}
            aria-label="Book a Consultation"
          >
            Book Consultation
          </button>
          <button
            className="md:hidden cursor-pointer p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <FaTimes size={20} className="text-gray-700" />
            ) : (
              <FaBars size={20} className="text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <ul className="flex flex-col p-4">
            {navItems.map((item, index) => (
              <li key={item.title} className="py-2">
                {item.hasDropdown === false ? (
                  <Link
                    to={item.path}
                    className="block text-sm font-medium text-gray-700 hover:text-black transition"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <div>
                    <button
                      className="flex items-center justify-between w-full text-sm font-medium text-gray-700 hover:text-black transition"
                      aria-expanded={isMobileOpen}
                      aria-haspopup="true"
                    >
                      {item.title}
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="size-4 text-gray-400"
                      />
                    </button>
                    <div className="pl-4 pt-2">
                      {item.dropdown.map((drop, idx) => (
                        <Link
                          key={`${drop.title}-${idx}`}
                          to={drop.path}
                          className="block py-1 text-sm text-gray-600 hover:text-gray-900 transition"
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {drop.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
            <li className="py-2">
              <button
                className="w-full text-left bg-[#D26C44] rounded-md text-white px-4 py-2 text-sm font-medium hover:bg-[#c05a34] transition-colors"
                onClick={() => {
                  navigate("/sawtar/consultation");
                  setIsMobileOpen(false);
                }}
              >
                Book Consultation
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>

      {/* Mobile Dropdown */}
      {isMobileOpen && (
        <div className="md:hidden bg-white shadow-lg overflow-hidden">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-100 last:border-b-0"
              >
                {item.hasDropdown === false ? (
                  <Link
                    to={item.path}
                    className="block py-2 text-sm text-gray-700 hover:text-indigo-600 transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <Menu as="div" className="relative">
                    <MenuButton className="flex items-center justify-between w-full py-2 text-sm text-gray-700 hover:text-indigo-600 transition-colors">
                      {item.title}
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="size-4 text-gray-400 transition-transform data-[open]:rotate-180"
                      />
                    </MenuButton>
                    <MenuItems
                      transition
                      className="pl-4 pt-2 pb-4 w-auto max-h-[400px] overflow-y-auto bg-white transition focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-100 data-[enter]:ease-out data-[leave]:duration-75 data-[leave]:ease-in"
                    >
                      {item.dropdown.map((drop, idx) => (
                        <MenuItem key={idx}>
                          <Link
                            to={drop.path}
                            className="block px-4 py-1.5 text-sm text-gray-600 hover:text-indigo-600 transition-colors data-[focus]:bg-gray-100 data-[focus]:text-gray-900 data-[focus]:outline-none"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {drop.title}
                          </Link>
                        </MenuItem>
                      ))}
                    </MenuItems>
                  </Menu>
                )}
              </div>
            ))}
            {topLinks.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                className="block py-1.5 text-sm text-gray-700 hover:text-indigo-600 transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <Link
                to="/sawtar/login"
                className="flex items-center gap-2 text-gray-700 hover:text-black py-1 text-sm transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                <IoIosPerson className="text-base" />
                <span>Sign In</span>
              </Link>
              <Link
                to="/sawtar/pro-login"
                className="flex items-center gap-2 text-gray-700 hover:text-black py-1 text-sm transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                <FaHeadset className="text-base" />
                <span>Sign In as Pro</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
              <button
                className="w-full bg-[#365150] text-white py-2 rounded-full text-xs font-medium shadow-md"
                onClick={() => {
                  setIsMobileOpen(false);
                  navigate("/sawtar/consultation");
                }}
              >
                Book Consultation
              </button>
              <button
                className="w-full bg-[#D26C44] text-white py-2 rounded-full text-xs font-medium shadow-md"
                onClick={handleOpenModal}
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Navbar;