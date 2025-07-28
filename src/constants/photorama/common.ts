export const App = {
  GATEWAY_PORT: 9666,
} as const;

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
  NOTE: '/note',
  USERS: '/users',
  IMAGES: '/images',
} as const;

export const AppPath = {
  EMAIL: '/email',
  SUGGESTED: '/suggested',
  CONFIRM: '/confirm',
} as const;

export const AppDataRoute = {
  DATA: '/data',
  PICTURES: '/pictures',
  FEED: '/feed',
  USERS: '/users',
  TEMP: '/temp',
} as const;

export const AppApiVersion = {
  V1: '/api/v1',
  V2: '/api/v2',
} as const;

export const CookieName = {
  USER_SESSION_ID: 'user_session_id',
  USER_TOKEN: 'user_token',
  SIGNUP_SESSION_ID: 'signup_session_id',
} as const;

// TODO Временно ходим на сервы академии
// TODO Придумать как организовать сервисы
export const PHOTORAMA_URL = 'https://25.javascript.htmlacademy.pro/kekstagram/data';

export const PHOTORAMA_BASE_IMAGE_DATA_URL = './data/photorama/users';

export const PHOTORAMA_FILE_SYSTEM_BASE_DATA_PATH = './data/photorama';

export const PHOTORAMA_BASE_URL = 'http://localhost:9666';

export const PHOTORAMA_FULL_TEMP_AVATARS_URL_PATH = `${PHOTORAMA_BASE_URL}${AppRoute.PHOTORAMA}${AppApiVersion.V1}${AppDataRoute.TEMP}/avatars`;

export const PhotoramaFilePath = {
  PICTURES: '/data/photorama/pictures',
  FEED: '/data/photorama/feed',
  USERS: '/data/photorama/users',
  STATIC: '/data/photorama/static',
  TEMP_AVATARS: '/data/photorama/temp',
} as const;
