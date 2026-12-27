import type { bookTypes, bookCovers } from './constants';

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  qty: number;
  type: keyof typeof bookTypes;
  cover?: keyof typeof bookCovers;
}

export interface Delivery {
  type: 'pickup' | 'courier';
  address?: string;
  giftWrap?: boolean;
  point?: string;
  pointLabel?: string;
}

export interface PickupPoint {
  value: string;
  label: string;
}
