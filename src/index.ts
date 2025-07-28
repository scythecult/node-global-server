import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { json, type Request, type Response, urlencoded } from 'express';
import { StatusCodes } from 'http-status-codes';
import morgan from 'morgan';
import { CORS_ALLOWED_URL, UPLOAD_MAX_FILE_SIZE } from './constants/common';
import { App, AppApiVersion, AppRoute } from './constants/photorama/common';
import { errorMiddleware } from './middleware/errorMiddleware';
import { apiRouter } from './routes/index';
import { photoramaRouter } from './routes/photorama';

const app = express();

app.use(cors({ origin: CORS_ALLOWED_URL }));
app.use(json({ limit: UPLOAD_MAX_FILE_SIZE }));
app.use(urlencoded({ extended: true, limit: UPLOAD_MAX_FILE_SIZE }));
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

app.use('*not-found', (request: Request, response: Response) => {
  console.info('Not found', request.originalUrl);

  response.status(StatusCodes.NOT_FOUND).json({ message: 'Not found' });
});

app.use(errorMiddleware);

app.listen(App.GATEWAY_PORT, () => {
  console.info(`Server listening on port ${App.GATEWAY_PORT}`);
});
