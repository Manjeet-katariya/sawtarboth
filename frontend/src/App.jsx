import { Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect, Suspense, lazy } from 'react';
import './App.css';

import Navbar from './components/navbar/index.jsx';
import Footer from './components/footer/footer';
import FloatingIcons from './components/FloatingIcons';
import QuoteModal from './components/modal/QuoteModal.jsx';
import ScrollToTop from './components/ScrollToTop.js';
import Loader from './components/Loader.jsx';
import FreelancerNavbar from './components/navbar/FreelancerNavbar.jsx';
import Ecommerce from './components/ecommerce/B2C/Home.jsx';
import EcommerceNavbar from './components/navbar/EcommerceNavbar.jsx';
import ProductFilterPage from './components/ecommerce/ProductFilterPage.jsx';
import Freelisting from './components/freelancers/Listing/Free-listing.jsx';
import Category from './components/freelancers/Category.jsx';
import CreateBusiness from './components/freelancers/Listing/CreateBusiness.jsx';
import Businesspage from './components/freelancers/Listing/Businesspage.jsx';
import Productdetails from './components/ecommerce/Productdetails.jsx';
import MainEcommercePage from './components/ecommerce/Index';
import HomeB2B from './components/ecommerce/B2B/Home';
import B2BEcommerce from './components/ecommerce/B2B/Home';
import CartPage from './components/ecommerce/CartPage';
import CmsApp from './components/CMS/CmsApp';
import AITool from './components/AI/Tool/AITool';
const NotFound = lazy(() => import('./components/NotFound'));
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

// Lazy-loaded components
const Home = lazy(() => import('./components/homepage/Home'));
const Login = lazy(() => import('./components/login'));
const ProSignIn = lazy(() => import('./components/ProSignIn'));
const Consult = lazy(() => import('./components/consultation/Consult'));
const Designs = lazy(() => import('./components/AI/Designs'));
const Quotation = lazy(() => import('./components/quotation/Quotation'));
const Index = lazy(() => import('./components/ecommerce/Index'));
const Social = lazy(() => import('./components/social/Index'));
const Howitworks = lazy(() => import('./components/How-it-works/Index'));
const Completeproductview = lazy(() => import('./components/Completeproductview'));
const Designers = lazy(() => import('./components/Designers/Designers'));
const Freelancers = lazy(() => import('./components/freelancers/index'));
const Browsecategory = lazy(() => import('./components/freelancers/Browsecategory'));
const Mainfreelancers = lazy(() => import('./components/freelancers/Mainfreelancers'));
const FreelancerProfile = lazy(() => import('./components/freelancers/FreelancerProfile'));
const LivingRoom = lazy(() => import('./components/Interiorsection/livingroom/Index'));
const Bathroom = lazy(() => import('./components/Interiorsection/bathroom/Index'));
const Kitchen = lazy(() => import('./components/Interiorsection/kitchen/Index'));
const Studyroom = lazy(() => import('./components/Interiorsection/Studyroom/Index'));
const Wardrobe = lazy(() => import('./components/Interiorsection/wardrobe/Index'));
const Bedroom = lazy(() => import('./components/Interiorsection/bedroom/Index'));
const Registration = lazy(() => import('./components/freelancers/Registeration'));
const Magazine = lazy(() => import('./components/magazines/Index'));

// LayoutWrapper manages visibility
function LayoutWrapper({ children }) {
  const location = useLocation();
  const is404 = children.type === NotFound || 
               (children.props && children.props.children && children.props.children.type === NotFound);

  const hideNavbar = [
    '/sawtar/login',
    '/sawtar/pro-login',
    '/sawtar/quotation',
    '/sawtar/freelancer/browse-category',
    '/sawtar/freelancer/category',
    '/sawtar/ecommerce/filter',
    '/sawtar/freelancer/free-listing',
    '/sawtar/ecommerce/b2c', 
    '/sawtar/ecommerce',
    '/sawtar/freelancer/create-business',
    '/sawtar/designs/Tool',
    '/sawtar/cms',
    '/sawtar/cms/*'
  ].includes(location.pathname) || 
  location.pathname.startsWith('/sawtar/ecommerce/product/') ||
  location.pathname.startsWith('/sawtar/ecommerce/') ||
  location.pathname.startsWith('/sawtar/cms/') || is404

  const showFreelancerNavbar = 
    location.pathname === '/sawtar/freelancer/browse-category' ||
    location.pathname === '/sawtar/freelancer/free-listing' || 
    location.pathname === '/sawtar/freelancer/category' ||
    location.pathname === '/sawtar/freelancer/create-business';

  const showEcommerceNavbar =
    location.pathname === '/sawtar/ecommerce/b2c' ||
    location.pathname === '/sawtar/ecommerce/filter' ||
    location.pathname === '/sawtar/ecommerce' ||
    location.pathname.startsWith('/sawtar/ecommerce/product/') ||
    location.pathname.startsWith('/sawtar/ecommerce/');

  const hideFooter = [
    '/sawtar/login',
    '/sawtar/pro-login',
    '/sawtar/quotation',
    '/sawtar/cms',
    '/sawtar/designs/Tool',
    '/sawtar/cms/*'
  ].includes(location.pathname) ||
  location.pathname.startsWith('/sawtar/cms/') ||is404

  const hideQuoteModal = [
    '/sawtar/login',
    '/sawtar/pro-login',
    '/sawtar/quotation',
    '/sawtar/freelancer/browse-category',
    '/sawtar/freelancer/registration',
    '/sawtar/ecommerce/filter',
    '/sawtar/freelancer/free-listing',
    '/sawtar/freelancer/category',
    '/sawtar/freelancer/create-business',
    '/sawtar/freelancer/business',
    '/sawtar/freelancer/profile',
            '/sawtar/designs/Tool',

    '/sawtar/cms',
    '/sawtar/cms/*'
  ].includes(location.pathname) ||
  location.pathname.startsWith('/sawtar/cms/') ||is404

  const hideFloatingIcons = [
    '/sawtar/cms',
        '/sawtar/designs/Tool',
    '/sawtar/cms/*'
  ].includes(location.pathname) ||
  location.pathname.startsWith('/sawtar/cms/') ||is404;


  return (
    <div className="min-h-screen relative">
      {!hideNavbar && <Navbar />}
      {showFreelancerNavbar && <FreelancerNavbar />}
      {showEcommerceNavbar && <EcommerceNavbar />}
      {children}
      {!hideFooter && <Footer />}
      {!hideFloatingIcons && <FloatingIcons />}
      {!hideQuoteModal && <QuoteModal />}
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Route change loader (for transitions)
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const timer = setTimeout(() => {
      if (mounted) setLoading(false);
    }, 800);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [location.pathname]);

  return (
    <>
      {loading && <Loader />}
      <LayoutWrapper>
        <ScrollToTop />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/sawtar/" element={<Home />} />
            <Route path="/sawtar/login" element={<Login />} />
            <Route path="/sawtar/pro-login" element={<ProSignIn />} />
            <Route path="/sawtar/consultation" element={<Consult />} />
            <Route path="/sawtar/designs" element={<Designs />} />
                        <Route path="/sawtar/designs" element={<Designs />} />
<Route
  path="/sawtar/designs/Tool"
  element={
    <DndProvider backend={HTML5Backend}>
      <AITool />
    </DndProvider>
  }
/>

            <Route path="/sawtar/quotation" element={<Quotation />} />
            <Route path="/sawtar/ecommerce" element={<MainEcommercePage />} />
            <Route path="/sawtar/ecommerce/b2c" element={<Ecommerce />} />
            <Route path="/sawtar/ecommerce/b2b" element={<B2BEcommerce />} />
            <Route path="/sawtar/ecommerce/cart" element={<CartPage />} />
            <Route path="/sawtar/ecommerce/filter" element={<ProductFilterPage />} />
            <Route path="/sawtar/ecommerce/product/:id" element={<Productdetails />} />
            <Route path="/sawtar/social" element={<Social />} />
            <Route path="/sawtar/how-it-works" element={<Howitworks />} />
            <Route path="/sawtar/project-view" element={<Completeproductview />} />
            <Route path="/sawtar/designers" element={<Designers />} />
            <Route path="/sawtar/freelancer" element={<Freelancers />} />
            <Route path="/sawtar/freelancer/browse-category" element={<Browsecategory />} />
            <Route path="/sawtar/freelancer/category" element={<Category />} />
            <Route path="/sawtar/freelancer/home" element={<Mainfreelancers />} />
            <Route path="/sawtar/freelancer/profile" element={<FreelancerProfile />} />
            <Route path="/sawtar/freelancer/free-listing" element={<Freelisting />} />
            <Route path="/sawtar/freelancer/create-business" element={<CreateBusiness />} />
            <Route path="/sawtar/freelancer/business" element={<Businesspage />} />
            <Route path="/sawtar/interior/living-room" element={<LivingRoom />} />
            <Route path="/sawtar/interior/bathroom" element={<Bathroom />} />
            <Route path="/sawtar/interior/bedroom" element={<Bedroom />} />
            <Route path="/sawtar/interior/modular-kitchen" element={<Kitchen />} />
            <Route path="/sawtar/interior/study-room" element={<Studyroom />} />
            <Route path="/sawtar/interior/wardrobe" element={<Wardrobe />} />
            <Route path="/sawtar/freelancer/registration" element={<Registration />} />
            <Route path="/sawtar/magazines" element={<Magazine />} />
             <Route path="/sawtar/cms/*" element={<CmsApp />} /> 
              <Route path="*" element={<NotFound />} />

          </Routes>
        </Suspense>
      </LayoutWrapper>
    </>
  );
}

export default App;