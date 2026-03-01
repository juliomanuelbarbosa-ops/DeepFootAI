import express from 'express';
import { createServer as createViteServer } from 'vite';
import cors from 'cors';
import axios from 'axios';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API proxy routes
  app.post('/api/proxy', async (req, res) => {
    const { url, method, headers, data } = req.body;

    try {
      const response = await axios({
        url,
        method,
        headers,
        data,
      });
      res.status(response.status).send(response.data);
    } catch (error: any) {
      res.status(error.response?.status || 500).send(error.response?.data || 'An error occurred');
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
