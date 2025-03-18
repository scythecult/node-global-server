export const App = {
  GATEWAY_PORT: 9666,
};

export const AppRoute = {
  ROOT: '/',
  KEKSTAGRAM: '/kekstagram',
  LIKE: '/like',
  USER: '/user',
  COMMENTS: '/comments',
};

export const AppDataRoute = {
  DATA: '/data',
  PUBLICATIONS: '/pictures',
};

export const AppApiVersionSegment = {
  V1_API: '/api/v1',
};

// TODO Временно ходим на сервы академии
// TODO Придумать как организовать сервисы
export const KEKSTAGRAM_URL = 'https://25.javascript.htmlacademy.pro/kekstagram/data';

// TODO Переименовать в publications
export const KekstagramFilePath = {
  PICTURES: '/data/kekstagram/pictures',
  STATIC: '/data/kekstagram/static',
};
