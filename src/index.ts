import cors from 'cors';
import express, { json, type Request, type Response, urlencoded } from 'express';
import morgan from 'morgan';
import { App, AppApiVersionSegment, AppRoute } from './constants/common';
import { apiRouter } from './routes/index';
import { kekstagramRouter } from './routes/kekstagram';

const app = express();

// TODO Check for CORS-policy and setup new settings
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get(AppRoute.ROOT, apiRouter);
// TODO To acces to certain api-route need to be authorized
// TODO Add auth route
// TODO Extend to multiple sites [kekstagram, keksobooking, ...]

app.use(`${AppApiVersionSegment.V1_API}${AppRoute.KEKSTAGRAM}`, kekstagramRouter);

// TODO Add error handler
app.use('*', (request: Request, response: Response) => {
  response.status(404).json({ message: 'Not found' });
});

app.listen(App.GATEWAY_PORT, () => {
  console.info(`Server listening on port ${App.GATEWAY_PORT}`);
});
