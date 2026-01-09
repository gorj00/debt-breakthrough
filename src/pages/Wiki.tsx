import { useEffect, useRef } from 'react';

const Wiki = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // In development, load Docusaurus from the frontend URL (typically localhost:3000)
    // This avoids proxy complexity - Docusaurus runs with baseUrl: '/' on port 3000
    // In production, load from static files at /wiki/
    const currentPath = window.location.pathname;
    const wikiPath = currentPath.replace('/wiki', '') || '/';
    
    if (import.meta.env.DEV) {
      // Load directly from Docusaurus dev server using VITE_FRONTEND_URL
      const frontendUrl = import.meta.env.VITE_FRONTEND_URL || 'http://localhost:3000';
      const wikiUrl = `${frontendUrl}${wikiPath}${window.location.search}${window.location.hash}`;
      console.log('[Wiki] Loading iframe from:', wikiUrl);
      if (iframeRef.current) {
        iframeRef.current.src = wikiUrl;
      }
    } else {
      // Production: load from static files
      const wikiUrl = `/wiki${wikiPath}${window.location.search}${window.location.hash}`;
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

