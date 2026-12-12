import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Contact message endpoint
app.post('/api/contact-message', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  console.log(`Received contact message from ${name} <${email}>:`, String(message).slice(0, 100));
  return res.json({
    success: true,
    message: 'Message delivered to Nitish Kumar.',
    timestamp: new Date().toISOString(),
  });
});

// Serve resume website from /public/resume and static public assets
const publicDir = path.resolve(__dirname, 'public');
const resumeDir = path.resolve(publicDir, 'resume');

app.use('/resume', express.static(resumeDir));
app.get('/resume', (_req, res) => {
  res.sendFile(path.resolve(resumeDir, 'index.html'));
});
app.use(express.static(publicDir));

// Setup Vite middlewares in development or static server in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
