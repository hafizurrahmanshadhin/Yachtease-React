import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Footer from '../components/shared/Footer';
import Navbar from '../components/shared/Navbar';
import SportLight from '../components/shared/SportLight';

const MainLayout = () => {
  const location = useLocation();
  const scrollAreaRef = useRef(null);

  // scroll to top on path change
  useEffect(() => {
    scrollAreaRef.current?.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div ref={scrollAreaRef}>
      <ScrollRestoration />
      <SportLight />
      <Navbar />
      <div
        className={`${location.pathname !== '/' ? 'pt-28 xl:pt-[172px]' : ''}`}
      >
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
