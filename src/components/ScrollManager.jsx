import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Hash routing can't use #anchors for in-page sections, so links pass
// { state: { section: 'experience' } } and this scrolls to it.
export default function ScrollManager() {
  const { pathname, state, key } = useLocation();
  useEffect(() => {
    const id = state?.section;
    if (id) {
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
