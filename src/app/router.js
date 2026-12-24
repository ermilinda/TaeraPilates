import { useEffect, useState } from 'react';

const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

export function navigate(to) {
  if (to !== currentPath()) window.history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

export function usePath() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const update = () => setPath(currentPath());
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  return path;
}
