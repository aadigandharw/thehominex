import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation(); // ye automatically current route path dega

  useEffect(() => {
    window.scrollTo(0, 0); // jab bhi route change ho, scroll top
  }, [pathname]); // dependency me sirf pathname chahiye

  return null;
};

export default ScrollToTop;
