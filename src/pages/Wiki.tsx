import { useEffect, useRef } from 'react';

const Wiki = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    console.log('[Wiki] Component mounted');
    console.log('[Wiki] Window location:', {
      href: window.location.href,
      origin: window.location.origin,
      pathname: window.location.pathname,
      hostname: window.location.hostname,
    });
    console.log('[Wiki] Environment:', {
      DEV: import.meta.env.DEV,
      MODE: import.meta.env.MODE,
      VITE_FRONTEND_URL: import.meta.env.VITE_FRONTEND_URL,
    });
    
    // In development, load Docusaurus from the dev server (typically localhost:3000)
    // In production, load from static files at /wiki/ (served from public/wiki/)
    const currentPath = window.location.pathname;
    const wikiPath = currentPath.replace('/wiki', '') || '/';
    
    console.log('[Wiki] Path calculation:', {
      currentPath,
      wikiPath,
      search: window.location.search,
      hash: window.location.hash,
    });
    
    // Check if we're in development mode AND on localhost
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const isDev = (import.meta.env.DEV || import.meta.env.MODE === 'development') && isLocalhost;
    
    console.log('[Wiki] Mode detection:', {
      isLocalhost,
      isDev,
      hostname: window.location.hostname,
    });
    
    if (isDev) {
      // Development: Load directly from Docusaurus dev server
      const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:3000';
      const wikiUrl = `${frontendUrl}${wikiPath}${window.location.search}${window.location.hash}`;
      console.log('[Wiki] Development mode - Loading iframe from:', wikiUrl);
      if (iframeRef.current) {
        console.log('[Wiki] Setting iframe src to:', wikiUrl);
        iframeRef.current.src = wikiUrl;
      } else {
        console.error('[Wiki] iframeRef.current is null!');
      }
    } else {
      // Production: Load from static files using relative path
      // Files are served from public/wiki/ at /wiki/ path
      // Need to explicitly load index.html to avoid React Router intercepting
      let wikiUrl = `/wiki${wikiPath}`;
      // If it's the root path or ends with /, load index.html explicitly
      if (wikiPath === '/' || wikiPath.endsWith('/')) {
        wikiUrl = wikiUrl.replace(/\/$/, '') + '/index.html';
      } else if (!wikiPath.includes('.')) {
        // If it's a directory path without extension, add /index.html
        wikiUrl += '/index.html';
      }
      wikiUrl += `${window.location.search}${window.location.hash}`;
      console.log('[Wiki] Production mode - Loading iframe from:', wikiUrl);
      console.log('[Wiki] Full URL would be:', `${window.location.origin}${wikiUrl}`);
      if (iframeRef.current) {
        console.log('[Wiki] Setting iframe src to:', wikiUrl);
        iframeRef.current.src = wikiUrl;
      } else {
        console.error('[Wiki] iframeRef.current is null!');
      }
    }
    
    // Add iframe load/error handlers for debugging
    const iframe = iframeRef.current;
    if (iframe) {
      const handleLoad = () => {
        console.log('[Wiki] Iframe loaded successfully');
        console.log('[Wiki] Iframe src attribute:', iframe.src);
        try {
          // Try to access iframe content (may fail due to CORS)
          const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
          if (iframeDoc) {
            console.log('[Wiki] Iframe document accessible:', {
              title: iframeDoc.title,
              url: iframeDoc.URL,
              readyState: iframeDoc.readyState,
              bodyText: iframeDoc.body?.textContent?.substring(0, 200),
            });
            // Check if it's the wiki or the React app
            const isWiki = iframeDoc.title?.includes('Wiki') || iframeDoc.querySelector('nav[class*="navbar"]');
            console.log('[Wiki] Is wiki content?', isWiki);
            if (!isWiki) {
              console.warn('[Wiki] WARNING: Iframe appears to have loaded React app instead of wiki!');
              console.warn('[Wiki] This means static files are not being served correctly.');
            }
          } else {
            console.log('[Wiki] Iframe document not accessible (CORS or same-origin policy)');
          }
        } catch (e) {
          console.log('[Wiki] Cannot access iframe content (expected if different origin):', e);
        }
      };
      
      const handleError = (e: ErrorEvent) => {
        console.error('[Wiki] Iframe error:', e);
      };
      
      iframe.addEventListener('load', handleLoad);
      iframe.addEventListener('error', handleError);
      
      return () => {
        iframe.removeEventListener('load', handleLoad);
        iframe.removeEventListener('error', handleError);
      };
    }
  }, []);

  return (
    <iframe
      ref={iframeRef}
      className="w-full h-screen border-0"
      title="Owino Wiki"
      style={{ 
        minHeight: '100vh',
        display: 'block'
      }}
      allow="fullscreen"
    />
  );
};

export default Wiki;

