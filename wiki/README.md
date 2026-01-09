# Owino Wiki

This is the Docusaurus-based wiki for the Owino application. It provides comprehensive documentation, FAQs, and guides for users and developers.

## Development

To run the wiki locally with the main app:

```bash
npm run dev
```

This will start both:
- The main React app on `http://localhost:8080`
- The Docusaurus wiki dev server on `http://localhost:3000`

The wiki will be available at `http://localhost:8080/wiki` (proxied through Vite).

### Running servers separately

If you need to run them separately:

```bash
# Terminal 1: Main app
npm run dev:app

# Terminal 2: Wiki
npm run dev:wiki
```

## Building

The wiki is automatically built when you run:

```bash
npm run build
```

This will:
1. Build the Docusaurus wiki
2. Copy the build output to `public/wiki/`
3. Build the main React app

## Structure

- `docs/` - Documentation pages (markdown files)
- `src/css/custom.css` - Custom styling to match Owino brand colors
- `docusaurus.config.ts` - Docusaurus configuration
- `sidebars.ts` - Sidebar navigation configuration

## Styling

The wiki uses Owino's brand colors:
- Primary: `#00c150` (hsl(145 63% 49%))
- Matches the main app's color scheme

## Adding Content

1. Add new markdown files to `docs/`
2. The sidebar will automatically update based on the file structure
3. Use frontmatter for metadata if needed

## Integration

The wiki is integrated into the main React app:
- Development: Proxied through Vite at `/wiki`
- Production: Served as static files from `public/wiki/`
- Route: `/wiki/*` handled by `src/pages/Wiki.tsx`
