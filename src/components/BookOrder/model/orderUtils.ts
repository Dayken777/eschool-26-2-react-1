import type { Book, Delivery } from './types';

export function getBooksCount(books: Book[]) {
  return books.reduce((acc, current) => {
    return acc + current.qty;
  }, 0);
}

export function getPrice(books: Book[], delivery: Delivery) {
  const giftWrapCost = delivery.type === 'courier' && delivery.giftWrap ? 100 : 0;

  return books.reduce((acc, current) => {
    acc += current.qty * current.price;

    if (current.type === 'paper' && current.cover === 'hard') {
      acc += current.qty * 200;
    }

    return acc;
  }, giftWrapCost);
}
