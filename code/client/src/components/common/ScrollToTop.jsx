import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force immediate instant jump to top without smooth scroll delay
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // Zero animation time
    });

    // Fallback for immediate DOM scroll reset
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
};

export default ScrollToTop;
