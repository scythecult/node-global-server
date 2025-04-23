import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { json, type Request, type Response, urlencoded } from 'express';
import { StatusCodes } from 'http-status-codes';
import morgan from 'morgan';
import { App, AppApiVersion, AppRoute } from './constants/common';
import { apiRouter } from './routes/index';
import { photoramaRouter } from './routes/photorama';

const app = express();

// TODO Check for CORS-policy and setup new settings
app.use(cors({ origin: 'http://localhost:5173' }));
// TODO Research about body size limit
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));
// TODO Add helmet
// TODO Add rate-limiter (express-rate-limit)?
// TODO Add data sanitization against NoSQL injection and XSS (xss-clean)?
// TODO Add preventring of parameter pollution (hpp)?

app.get(AppRoute.ROOT, apiRouter);
// TODO To acces to certain api-route need to be authorized
// TODO Add auth route
// TODO Extend to multiple sites [kekstagram, keksobooking, ...]

app.use(`${AppRoute.PHOTORAMA}${AppApiVersion.V1}`, photoramaRouter);

// TODO Add error handler
app.use('*not-found', (request: Request, response: Response) => {
  console.info('Not found', request.originalUrl);

  response.status(StatusCodes.NOT_FOUND).json({ message: 'Not found' });
});

app.listen(App.GATEWAY_PORT, () => {
  console.info(`Server listening on port ${App.GATEWAY_PORT}`);
});
