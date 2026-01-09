import { execSync } from 'child_process';
import { copyFileSync, cpSync, existsSync, rmSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const wikiDir = join(process.cwd(), 'wiki');
const buildDir = join(wikiDir, 'build');
const publicWikiDir = join(process.cwd(), 'public', 'wiki');
const configPath = join(wikiDir, 'docusaurus.config.ts');

console.log('Building Docusaurus wiki...');

// Install wiki dependencies first
try {
  console.log('Installing wiki dependencies...');
  execSync('npm install', { 
    cwd: wikiDir, 
    stdio: 'inherit'
  });
  console.log('✓ Wiki dependencies installed');
} catch (error) {
  console.error('✗ Failed to install wiki dependencies:', error);
  process.exit(1);
}

// Temporarily update baseUrl for production build
let originalConfig = '';
try {
  originalConfig = readFileSync(configPath, 'utf8');
  // Replace baseUrl: '/' with baseUrl: '/wiki/'
  const productionConfig = originalConfig.replace(
    /baseUrl:\s*['"]\/['"]/,
    "baseUrl: '/wiki/'"
  );
  writeFileSync(configPath, productionConfig, 'utf8');
  console.log('✓ Updated baseUrl to /wiki/ for production build');
} catch (error) {
  console.error('✗ Failed to update config:', error);
  process.exit(1);
}

// Get frontend URL from environment (Vite provides VITE_FRONTEND_URL)
const frontendUrl = process.env.VITE_FRONTEND_URL || process.env.FRONTEND_URL || 'https://owino.app';
console.log(`✓ Using frontend URL: ${frontendUrl}`);

// Build Docusaurus with environment variables
try {
  execSync('npm run build', { 
    cwd: wikiDir, 
    stdio: 'inherit',
    env: { 
      ...process.env,
      VITE_FRONTEND_URL: frontendUrl,
      FRONTEND_URL: frontendUrl
    }
  });
  console.log('✓ Docusaurus build completed');
} catch (error) {
  // Restore original config on error
  writeFileSync(configPath, originalConfig, 'utf8');
  console.error('✗ Docusaurus build failed:', error);
  process.exit(1);
}

// Restore original config
writeFileSync(configPath, originalConfig, 'utf8');
console.log('✓ Restored baseUrl to / for development');

// Copy build output to public folder
if (existsSync(publicWikiDir)) {
  rmSync(publicWikiDir, { recursive: true, force: true });
}

if (existsSync(buildDir)) {
  cpSync(buildDir, publicWikiDir, { recursive: true });
  console.log('✓ Wiki build copied to public/wiki');
} else {
  console.error('✗ Wiki build directory not found');
  process.exit(1);
}

console.log('✓ Wiki build process completed');

