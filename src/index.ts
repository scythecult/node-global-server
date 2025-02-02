import express, { json, urlencoded } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { App, AppRoute } from './constants/common';
import { apiRouter } from './routes';
import { kekstagramRouter } from './routes/kekstagram';

const app = express();

// TODO Check for CORS-policy and setup new settings
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get(AppRoute.ROOT, apiRouter);
app.use(AppRoute.KEKSTAGRAM, kekstagramRouter);

app.listen(App.GATEWAY_PORT, () => {
  console.log(`Server listening on port ${App.GATEWAY_PORT}`);
});
