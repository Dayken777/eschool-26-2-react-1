import { normalizeString } from '../../../utils/normalizeString';
import type { Card } from './types';

export function filterCards(initialCards: Card[], query: string): Card[] {
  const normalizedQuery = normalizeString(query);

  return initialCards.filter(
    (card) =>
      normalizeString(card.title).includes(normalizedQuery) ||
      normalizeString(card.description).includes(normalizedQuery),
  );
}
