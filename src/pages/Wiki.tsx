import { useEffect, useRef } from 'react';

const Wiki = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // In development, load Docusaurus from the frontend URL (typically localhost:3000)
    // This avoids proxy complexity - Docusaurus runs with baseUrl: '/' on port 3000
    // In production, load from static files at /wiki/ using full absolute URL
    const currentPath = window.location.pathname;
    const wikiPath = currentPath.replace('/wiki', '') || '/';
    
    // Check if we're in development mode AND on localhost
    // In production, always use static files with absolute URL
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const isDev = (import.meta.env.DEV || import.meta.env.MODE === 'development') && isLocalhost;
    
    if (isDev) {
      // Development: Load directly from Docusaurus dev server using VITE_FRONTEND_URL
      // Only use localhost fallback in development when actually on localhost
      const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:3000';
      const wikiUrl = `${frontendUrl}${wikiPath}${window.location.search}${window.location.hash}`;
      console.log('[Wiki] Loading iframe from (dev):', wikiUrl);
      if (iframeRef.current) {
        iframeRef.current.src = wikiUrl;
      }
    } else {
      // Production: Load from static files at /wiki/ using full absolute URL
      // Use VITE_FRONTEND_URL or fallback to current origin
      const frontendUrl = import.meta.env.VITE_FRONTEND_URL || window.location.origin;
      const wikiUrl = `${frontendUrl}/wiki${wikiPath}${window.location.search}${window.location.hash}`;
      console.log('[Wiki] Loading iframe from (prod):', wikiUrl);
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

