import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';
import { useTheme, useMediaQuery } from '@mui/material';

const NavMenu = ({ items, collapsed }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <nav className="overflow-hidden">
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index} className="relative group">
            {item.submenus ? (
              <NavMenuGroup item={item} collapsed={collapsed} isMobile={isMobile} />
            ) : (
              <Tooltip 
                title={item.title} 
                placement="right"
                arrow
                disableHoverListener={!collapsed && !isMobile}
              >
                <div>
                  <NavLink
                    to={item.path}
                    end={item.exact}
                    className={({ isActive }) => 
                      `flex items-center px-4 py-3 text-sm font-medium transition-all duration-200
                      ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}
                      ${collapsed || isMobile ? 'justify-center' : ''}`
                    }
                  >
                    <i className={`${item.icon} ${item.isActive ? 'text-indigo-500' : 'text-gray-500'} 
                      ${isMobile ? 'text-2xl' : 'text-xl'} transition-all duration-200 group-hover:scale-110`}></i>
                    {!collapsed && !isMobile && (
                      <>
                        <span className="ml-3">{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </div>
              </Tooltip>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

const NavMenuGroup = ({ item, collapsed, isMobile }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group">
      <Tooltip 
        title={item.title} 
        placement="right"
        arrow
        disableHoverListener={!collapsed && !isMobile}
      >
        <div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200
            text-gray-600 hover:bg-gray-100
            ${collapsed || isMobile ? 'justify-center' : ''}`}
          >
            <i className={`${item.icon} text-gray-500 ${isMobile ? 'text-2xl' : 'text-xl'} transition-all duration-200 group-hover:scale-110`}></i>
            {!collapsed && !isMobile && (
              <>
                <span className="ml-3">{item.title}</span>
                <span className="ml-auto">
                  <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'} text-xs text-gray-400 transition-transform duration-200`}></i>
                </span>
              </>
            )}
          </button>
        </div>
      </Tooltip>
      
      {(!collapsed || isOpen) && isOpen && (
        <ul className={`${isMobile ? 'ml-0' : 'ml-2'} mt-1 space-y-1`}>
          {item.submenus.map((submenu, subIndex) => (
            <li key={subIndex} className="relative group">
              <Tooltip 
                title={submenu.title} 
                placement="right"
                arrow
                disableHoverListener={!collapsed && !isMobile}
              >
                <div>
                  <NavLink
                    to={submenu.path}
                    className={({ isActive }) => 
                      `block px-4 py-2 text-sm transition-all duration-200 rounded
                      ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}
                      ${collapsed || isMobile ? 'text-center' : 'pl-11'}`
                    }
                  >
                    {collapsed || isMobile ? (
                      <i className={`${submenu.icon || 'fas fa-circle'} text-gray-400 ${isMobile ? 'text-xl' : 'text-lg'}`}></i>
                    ) : (
                      submenu.title
                    )}
                  </NavLink>
                </div>
              </Tooltip>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NavMenu;