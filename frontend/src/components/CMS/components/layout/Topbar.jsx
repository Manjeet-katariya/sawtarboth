import { useCmsContext } from '../../contexts/CmsContext';
import SearchBar from '../ui/SearchBar';
import { FiBell } from 'react-icons/fi';
import { HiOutlineMenuAlt2 } from 'react-icons/hi';

const Topbar = () => {
  const { toggleSidebar, sidebarCollapsed } = useCmsContext();

  return (
    <header
      className={`fixed top-0 right-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 h-16 
      transition-all duration-300 ease-in-out
      ${sidebarCollapsed ? 'left-20 lg:left-20' : 'left-64 lg:left-64'}`}
    >
      <div className="flex justify-between items-center w-full h-full px-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="text-gray-500 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200"
            aria-label="Toggle sidebar"
          >
            <HiOutlineMenuAlt2 className="w-5 h-5" />
          </button>
          <SearchBar />
        </div>
        <div className="flex items-center space-x-4">
          <button
            className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="Notifications"
          >
            <FiBell className="w-5 h-5" />
            <span className="absolute top-1 right-1 inline-flex items-center justify-center w-3 h-3 text-[10px] font-bold text-white bg-indigo-600 rounded-full">
              3
            </span>
          </button>
          <div className="relative group">
            <div className="flex items-center space-x-2 cursor-pointer">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="User Profile"
                className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
              />
              <span className="hidden md:inline text-sm font-medium text-gray-700">
                Sarah Johnson
              </span>
            </div>
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Your Profile
              </a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Settings
              </a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Sign out
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;