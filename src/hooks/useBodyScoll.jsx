// hooks/useBodyScroll.js
import { useEffect } from 'react';

const useBodyScroll = (isLoading) => {
  useEffect(() => {
    // Scroll to the top of the page when loading starts
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0); // Scroll to the top
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);
};

export default useBodyScroll;