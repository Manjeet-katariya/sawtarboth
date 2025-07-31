import { Routes, Route } from 'react-router-dom';
import Dashboard from '../CMS/pages/Dashboard';
import ContentList from '../CMS/pages/content/ContentList';
import ContentEdit from '../CMS/pages/content/ContentEdit';
import Overview from '../CMS/pages/analytics/Overview';
import Reports from '../CMS/pages/analytics/Reports';
import Profile from '../CMS/pages/settings/Profile';
import System from '../CMS/pages/settings/System';

const CmsRoutes = () => {
  return (
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="content">
        <Route index element={<ContentList />} />
        <Route path="new" element={<ContentEdit />} />
        <Route path="edit/:id" element={<ContentEdit />} />
        <Route path="categories" element={<div>Categories</div>} />
      </Route>
      <Route path="analytics">
        <Route index element={<Overview />} />
        <Route path="reports" element={<Reports />} />
      </Route>
      <Route path="settings">
        <Route path="profile" element={<Profile />} />
        <Route path="system" element={<System />} />
      </Route>
    </Routes>
  );
};

export default CmsRoutes;