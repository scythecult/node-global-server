import express, { json, urlencoded } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { App } from './constants/common';
import { apiRouter } from './routes';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(json());
app.use(urlencoded({ extended: true }));

app.use(apiRouter);

app.listen(App.GATEWAY_PORT, () => {
  console.log(`Server listening on port ${App.GATEWAY_PORT}`);
});
