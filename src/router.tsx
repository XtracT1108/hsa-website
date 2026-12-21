import React, { createContext, useContext, useState, useEffect } from 'react';

export type RoutePath =
  | '/'
  | '/ausbildung'
  | '/studienkolleg'
  | '/healthcare'
  | '/japan'
  | '/korea'
  | '/live-classes'
  | '/about'
  | '/synergy'
  | '/partners'
  | '/openings'
  | '/admission'
  | '/contact';

interface RouterContextType {
  currentPath: string;
  navigate: (path: string, options?: { replace?: boolean; scroll?: boolean }) => void;
  searchParams: URLSearchParams;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  navigate: () => {},
  searchParams: new URLSearchParams(),
});

function getNormalizedPath(): string {
  // Check hash first if used (e.g. #/ausbildung)
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const cleanHash = hash.slice(1).split('?')[0];
    return cleanHash || '/';
  }
  
  // Otherwise use pathname
  const path = window.location.pathname;
  return path || '/';
}

function getSearchParams(): URLSearchParams {
  const hash = window.location.hash;
  if (hash && hash.includes('?')) {
    const query = hash.split('?')[1];
    return new URLSearchParams(query);
  }
  return new URLSearchParams(window.location.search);
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(getNormalizedPath);
  const [searchParams, setSearchParams] = useState<URLSearchParams>(getSearchParams);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getNormalizedPath());
      setSearchParams(getSearchParams());
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = (to: string, options?: { replace?: boolean; scroll?: boolean }) => {
    const [pathPart, queryPart] = to.split('?');
    const newPath = pathPart || '/';

    // Update history state
    // We update both pathname and hash for maximum compatibility across preview environments
    try {
      if (options?.replace) {
        window.history.replaceState(null, '', `#${to}`);
      } else {
        window.history.pushState(null, '', `#${to}`);
      }
    } catch {
      window.location.hash = `#${to}`;
    }

    setCurrentPath(newPath);
    setSearchParams(new URLSearchParams(queryPart || ''));

    if (options?.scroll !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate, searchParams }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children: React.ReactNode;
  activeClassName?: string;
}

export const Link: React.FC<LinkProps> = ({
  href,
  className = '',
  activeClassName = '',
  children,
  onClick,
  ...rest
}) => {
  const { currentPath, navigate } = useRouter();
  const isActive = currentPath === href;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
    // Allow default for external links or if special keys are pressed
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || e.metaKey || e.ctrlKey) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={`#${href}`}
      onClick={handleClick}
      className={`${className} ${isActive ? activeClassName : ''}`}
      {...rest}
    >
      {children}
    </a>
  );
};
