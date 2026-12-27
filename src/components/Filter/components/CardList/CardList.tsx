import Card from '../../../ui/Card/Card';
import type { Card as CardData } from '../../model/types';
import s from './CardList.module.css';

interface CardListProps {
  cards: CardData[];
}

export default function CardList({ cards }: CardListProps) {
  return (
    <div className={s.grid}>
      {cards.map((card) => (
        <Card
          className={s.card}
          key={card.id}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
}
