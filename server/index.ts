import express from 'express';
import { reserveRouter } from './routes/reserve';

const PORT = Number(process.env.PORT ?? 3001);

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api', reserveRouter);

  return app;
}

const app = createApp();
app.listen(PORT, () => {
  console.log(`Mirova reservation server listening on http://localhost:${PORT}`);
});
