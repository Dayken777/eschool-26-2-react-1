import type { Book, Delivery, PickupPoint } from './types';

export const books: Book[] = [
  {
    id: 1,
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    price: 900,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
  {
    id: 2,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    price: 400,
    qty: 0,
    type: 'ebook',
  },
  {
    id: 3,
    title: 'Атомные привычки',
    author: 'Джеймс Клир',
    price: 650,
    qty: 0,
    type: 'paper',
    cover: 'soft',
  },
];

export const addresses: PickupPoint[] = [
  { value: 'central', label: 'ул. Центральная, д. 10' },
  { value: 'forest', label: 'ул. Лесная, д. 12' },
  { value: 'park', label: 'ул. Парковая, д. 5' },
];

export const delivery: Delivery = {
  type: 'pickup',
  address: undefined,
  giftWrap: false,
  point: undefined,
};
