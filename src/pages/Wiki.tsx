import { useEffect, useRef } from 'react';

const Wiki = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // In development, load Docusaurus from the dev server (typically localhost:3000)
    // In production, load from static files at /wiki/ (served from public/wiki/)
    const currentPath = window.location.pathname;
    const wikiPath = currentPath.replace('/wiki', '') || '/';
    
    // Check if we're in development mode AND on localhost
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const isDev = (import.meta.env.DEV || import.meta.env.MODE === 'development') && isLocalhost;
    
    if (isDev) {
      // Development: Load directly from Docusaurus dev server
      const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:3000';
      const wikiUrl = `${frontendUrl}${wikiPath}${window.location.search}${window.location.hash}`;
      if (iframeRef.current) {
        iframeRef.current.src = wikiUrl;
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
      if (iframeRef.current) {
        iframeRef.current.src = wikiUrl;
      }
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

