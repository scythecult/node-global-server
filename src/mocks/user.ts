export const USER_SANYA_PUBLICATIONS = [
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/sanya/feed/images/19.jpg',
    likes: 11,
    isLiked: false,
    comments: [],
    description:
      "Если чётко сформулировать желание для Вселенной, то всё обязательно сбудется. Верьте в себя. Главное хотеть и мечтать..... / I've bought some potatoes.",
  },
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/sanya/feed/images/20.jpg',
    likes: 44,
    isLiked: false,
    comments: [
      {
        id: 100,
        avatarUrl: 'img/avatar-1.svg',
        message:
          'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше. Разве это композиция?! Что это за композиция?! Лица у людей на фотке перекошены, как-будто их избивают. Как можно было поймать такой неудачный момент?! Я потерял из-за этой фотки семью, детей и кота. Они сказали что не разделяют моей любви к искусству и ушли к соседу.',
        username: 'Николай',
      },
    ],
    description: 'Как же круто тут кормят #food #foodgram #instafood #delicious #yummy',
  },
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/sanya/feed/images/21.jpg',
    likes: 39,
    isLiked: false,
    comments: [
      {
        id: 200,
        avatarUrl: 'img/avatar-1.svg',
        message: 'Фокус размыт. Или это просто кто-то заляпал объектив?',
        username: 'Николай',
      },
      {
        id: 201,
        avatarUrl: 'img/avatar-5.svg',
        message: 'Шоб я так жил!',
        username: 'Тимур',
      },
    ],
    description: '#fun #party #cool #young',
  },
];

export const USER_PIROJOK_PUBLICATIONS = [
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/images/1.jpg',
    likes: 11,
    isLiked: false,
    comments: [],
    description:
      "Если чётко сформулировать желание для Вселенной, то всё обязательно сбудется. Верьте в себя. Главное хотеть и мечтать..... / I've bought some potatoes.",
  },
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/images/2.jpg',
    likes: 44,
    isLiked: false,
    comments: [
      {
        id: 100,
        avatarUrl: 'img/avatar-1.svg',
        message:
          'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше. Разве это композиция?! Что это за композиция?! Лица у людей на фотке перекошены, как-будто их избивают. Как можно было поймать такой неудачный момент?! Я потерял из-за этой фотки семью, детей и кота. Они сказали что не разделяют моей любви к искусству и ушли к соседу.',
        username: 'Николай',
      },
    ],
    description: 'Как же круто тут кормят #food #foodgram #instafood #delicious #yummy',
  },
  {
    id: crypto.randomUUID(),
    url: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/images/3.jpg',
    likes: 39,
    isLiked: false,
    comments: [
      {
        id: 200,
        avatarUrl: 'img/avatar-1.svg',
        message: 'Фокус размыт. Или это просто кто-то заляпал объектив?',
        username: 'Николай',
      },
      {
        id: 201,
        avatarUrl: 'img/avatar-5.svg',
        message: 'Шоб я так жил!',
        username: 'Тимур',
      },
    ],
    description: '#fun #party #cool #young',
  },
];
