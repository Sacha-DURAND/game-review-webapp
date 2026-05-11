import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollTop = () => {
  // useLocation nous permet de savoir sur quelle URL on se trouve
  const { pathname } = useLocation();

  useEffect(() => {
    // À chaque fois que le "pathname" (l'URL) change, on remonte à x: 0, y: 0
    window.scrollTo(0, 0);
  }, [pathname]);

  // Ce composant ne s'affiche pas à l'écran, il travaille en arrière-plan
  return null;
};

export default ScrollTop;