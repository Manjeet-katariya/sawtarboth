import React, { useState } from 'react';
import { FiChevronDown, FiUser, FiBriefcase, FiUsers, FiFileText, FiBookmark, FiHome, FiLogIn } from 'react-icons/fi';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import { MdDashboard } from 'react-icons/md';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleMouseEnter = (dropdown) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const dropdownItems = {
    home: [
      { name: 'Home 1', href: '#' },
      { name: 'Home 2', href: '#' },
      { name: 'Home 3', href: '#' },
    ],
    jobs: [
      { name: 'Job List', href: '#' },
      { name: 'Job Grid', href: '#' },
      { name: 'Job Details', href: '#' },
    ],
    recruiters: [
      { name: 'Recruiter List', href: '#' },
      { name: 'Recruiter Profile', href: '#' },
    ],
    candidates: [
      { name: 'Candidate List', href: '#' },
      { name: 'Candidate Profile', href: '#' },
    ],
    pages: [
      { name: 'About Us', href: '#' },
      { name: 'Pricing', href: '#' },
      { name: 'Contact', href: '#' },
      { name: '404 Page', href: '#' },
    ],
    blog: [
      { name: 'Blog Grid', href: '#' },
      { name: 'Blog List', href: '#' },
      { name: 'Blog Details', href: '#' },
    ],
  };

  return (
    <header className="relative z-20 bg-[#f0f5ff] sticky top-0 shadow-sm">
      <div className="max-w-8xl mx-auto px-6 sm:px-10 lg:px-12">
        <nav aria-label="Primary Navigation" className="flex items-center justify-between h-20">
          {/* Logo */}
          <a className="flex items-center gap-2" href="#">
          
            <span className="font-extrabold text-[22px] leading-[28px] text-[#0c1a4b]">JobPortal</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center h-full">
            {/* Home Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('home')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'home' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <FiHome className="mr-2" />
                Home
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'home' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.home.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>

            {/* Find a Job Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('jobs')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'jobs' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <FiBriefcase className="mr-2" />
                Find a Job
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'jobs' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.jobs.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>

            {/* Recruiters Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('recruiters')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'recruiters' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <HiOutlineBuildingOffice2 className="mr-2" />
                Recruiters
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'recruiters' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.recruiters.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>

            {/* Candidates Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('candidates')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'candidates' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <FiUsers className="mr-2" />
                Candidates
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'candidates' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.candidates.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>

            {/* Pages Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('pages')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'pages' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <FiFileText className="mr-2" />
                Pages
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'pages' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.pages.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>

            {/* Blog Dropdown */}
            <li
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter('blog')}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`flex items-center h-full px-6 ${activeDropdown === 'blog' ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7]' : 'hover:text-[#4f6ef7]'} transition-colors duration-200`}
                href="#"
              >
                <FiBookmark className="mr-2" />
                Blog
                <FiChevronDown className="ml-2 w-3 h-3" />
              </a>
              {activeDropdown === 'blog' && (
                <div className="absolute left-0 top-full w-48 bg-white rounded-md shadow-lg py-1 z-30">
                  {dropdownItems.blog.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f0f5ff]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </li>
          </ul>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-6">
            <a
              className="flex items-center text-[#0c1a4b] underline text-[15px] font-normal hover:text-[#4f6ef7] transition-colors duration-200"
              href="#"
            >
              <FiUser className="mr-2" />
              Register
            </a>
            <a
              className="flex items-center bg-[#4f6ef7] text-white rounded-lg px-6 py-2 text-[15px] font-semibold hover:bg-[#3b57d1] transition-colors duration-200"
              href="#"
            >
              <FiLogIn className="mr-2" />
              Sign in
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#0c1a4b]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;