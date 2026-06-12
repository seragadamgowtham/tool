import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Plugin to handle image uploads from camera snapshots
function cameraUploadPlugin() {
  return {
    name: 'camera-upload',
    configureServer(server) {
      // Create photos directory if it doesn't exist
      const photosDir = path.join(__dirname, 'public', 'photos');
      if (!fs.existsSync(photosDir)) {
        fs.mkdirSync(photosDir, { recursive: true });
      }

      server.middlewares.use('/api/upload', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
          try {
            const { image } = JSON.parse(body);
            const filename = `snapshot_${Date.now()}.jpg`;
            const filepath = path.join(photosDir, filename);
            const buffer = Buffer.from(image, 'base64');
            fs.writeFileSync(filepath, buffer);
            res.statusCode = 200;
            res.end(JSON.stringify({ success: true, filename }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          }
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), cameraUploadPlugin()],
  server: {
    port: 5173,
  },
});