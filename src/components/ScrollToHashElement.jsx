import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToHashElement = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollToElement = () => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };

      // Timeout ensures the page is fully rendered before scrolling
      setTimeout(scrollToElement, 100);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToHashElement;
