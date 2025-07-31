import { useCmsContext } from '../../contexts/CmsContext';
import NavMenu from '../ui/NavMenu';
import { useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { sidebarOpen, sidebarCollapsed } = useCmsContext();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { 
      title: 'Dashboard', 
      icon: 'fas fa-tachometer-alt', 
      path: '/',
      exact: true,
      isActive: isActive('/')
    },
    {
      title: 'E-Commerce',
      icon: 'fas fa-shopping-cart',
      isActive: isActive('/ecommerce') || isActive('/ecommerce/products') || 
               isActive('/ecommerce/orders') || isActive('/ecommerce/customers'),
      submenus: [
        { title: 'Overview', path: '/ecommerce', isActive: isActive('/ecommerce') },
        { title: 'Products', path: '/ecommerce/products', isActive: isActive('/ecommerce/products') },
        { title: 'Orders', path: '/ecommerce/orders', isActive: isActive('/ecommerce/orders') },
        { title: 'Customers', path: '/ecommerce/customers', isActive: isActive('/ecommerce/customers') },
      ],
    },
    {
      title: 'Freelancers',
      icon: 'fas fa-users',
      isActive: isActive('/freelancers') || isActive('/freelancers/manage') || 
               isActive('/freelancers/projects'),
      submenus: [
        { title: 'All Freelancers', path: '/freelancers', isActive: isActive('/freelancers') },
        { title: 'Manage', path: '/freelancers/manage', isActive: isActive('/freelancers/manage') },
        { title: 'Projects', path: '/freelancers/projects', isActive: isActive('/freelancers/projects') },
      ],
    },
    {
      title: 'Users',
      icon: 'fas fa-user-friends',
      isActive: isActive('/users') || isActive('/users/roles') || 
               isActive('/users/permissions'),
      submenus: [
        { title: 'All Users', path: '/users', isActive: isActive('/users') },
        { title: 'Roles', path: '/users/roles', isActive: isActive('/users/roles') },
        { title: 'Permissions', path: '/users/permissions', isActive: isActive('/users/permissions') },
      ],
    },
    {
      title: 'AI Design',
      icon: 'fas fa-robot',
      isActive: isActive('/ai-design') || isActive('/ai-design/templates') || 
               isActive('/ai-design/generator'),
      submenus: [
        { title: 'Dashboard', path: '/ai-design', isActive: isActive('/ai-design') },
        { title: 'Templates', path: '/ai-design/templates', isActive: isActive('/ai-design/templates') },
        { title: 'Generator', path: '/ai-design/generator', isActive: isActive('/ai-design/generator') },
      ],
    },
    {
      title: 'Social Media',
      icon: 'fas fa-share-alt',
      isActive: isActive('/social') || isActive('/social/scheduler') || 
               isActive('/social/analytics'),
      submenus: [
        { title: 'Platforms', path: '/social', isActive: isActive('/social') },
        { title: 'Scheduler', path: '/social/scheduler', isActive: isActive('/social/scheduler') },
        { title: 'Analytics', path: '/social/analytics', isActive: isActive('/social/analytics') },
      ],
    },
    {
      title: 'Content',
      icon: 'fas fa-file-alt',
      isActive: isActive('/content') || isActive('/content/new') || 
               isActive('/content/categories'),
      submenus: [
        { title: 'All Content', path: '/content', isActive: isActive('/content') },
        { title: 'Create New', path: '/content/new', isActive: isActive('/content/new') },
        { title: 'Categories', path: '/content/categories', isActive: isActive('/content/categories') },
      ],
    },
    { 
      title: 'Media', 
      icon: 'fas fa-images', 
      path: '/media',
      badge: 'New',
      isActive: isActive('/media')
    },
    {
      title: 'Analytics',
      icon: 'fas fa-chart-line',
      isActive: isActive('/analytics') || isActive('/analytics/reports') || 
               isActive('/analytics/realtime'),
      submenus: [
        { title: 'Overview', path: '/analytics', isActive: isActive('/analytics') },
        { title: 'Reports', path: '/analytics/reports', isActive: isActive('/analytics/reports') },
        { title: 'Real-time', path: '/analytics/realtime', isActive: isActive('/analytics/realtime') },
      ],
    },
    {
      title: 'Settings',
      icon: 'fas fa-cog',
      isActive: isActive('/settings/profile') || isActive('/settings/system') || 
               isActive('/settings/notifications'),
      submenus: [
        { title: 'Profile', path: '/settings/profile', isActive: isActive('/settings/profile') },
        { title: 'System', path: '/settings/system', isActive: isActive('/settings/system') },
        { title: 'Notifications', path: '/settings/notifications', isActive: isActive('/settings/notifications') },
      ],
    },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 z-40 bg-white shadow-xl flex flex-col h-screen 
      transition-all duration-300 ease-in-out
      ${sidebarOpen ? 'w-64' : 'w-20'}
      ${sidebarCollapsed ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'}`}
    >
      {/* Logo/Header */}
      <div className="h-16 flex items-center px-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center">
            <span className="text-white font-bold text-sm">CMS</span>
          </div>
          {!sidebarCollapsed && (
            <span className="text-lg font-semibold text-gray-800">Admin Panel</span>
          )}
        </div>
      </div>
      
      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <NavMenu
          collapsed={sidebarCollapsed}
          items={navItems}
        />
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="text-sm text-gray-500">v2.0.0</div>
          )}
          <button className="text-gray-500 hover:text-indigo-600 transition-colors">
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;