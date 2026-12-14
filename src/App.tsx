import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Products } from './pages/Products';
import { ProductCategory } from './pages/ProductCategory';
import { ProductDetails } from './pages/ProductDetails';
import { GetInTouch } from './pages/GetInTouch';
import { NotFound } from './pages/NotFound';

const ScrollToTopOnRouteChange: React.FC = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

const LegacyContactRedirect: React.FC = () => {
  const { search } = useLocation();
  return <Navigate to={`/contact${search}`} replace />;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <div className="min-h-screen flex flex-col bg-cds-white text-cds-black">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/about-us" element={<Navigate to="/about" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/category/:categorySlug" element={<ProductCategory />} />
            <Route path="/products/:productSlug" element={<ProductDetails />} />
            <Route path="/contact" element={<GetInTouch />} />
            <Route path="/get-in-touch" element={<LegacyContactRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
