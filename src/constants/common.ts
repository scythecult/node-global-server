export const CORS_WHITE_LIST = ['http://localhost:5173', '/Users/scythecult/Frontend/Study/global-backend'];

export const App = {
  GATEWAY_PORT: 9666,
};

export const AppRoute = {
  ROOT: '/',
  PHOTORAMA: '/photorama',
  LIKES: '/likes',
  USER: '/user',
  COMMENTS: '/comments',
  PUBLICATIONS: '/publications',
  SIGNUP: '/signup',
  LOGIN: '/login',
  ACCOUNTS: '/accounts',
};

export const AppDataRoute = {
  DATA: '/data',
  PICTURES: '/pictures',
};

export const AppApiVersion = {
  V1: '/api/v1',
  V2: '/api/v2',
};

export const CookieName = {
  USER_SESSION_ID: 'session_id',
};

// TODO Временно ходим на сервы академии
// TODO Придумать как организовать сервисы
export const PHOTORAMA_URL = 'https://25.javascript.htmlacademy.pro/kekstagram/data';

export const PhotoramaFilePath = {
  PICTURES: '/data/photorama/pictures',
  STATIC: '/data/photorama/static',
};
