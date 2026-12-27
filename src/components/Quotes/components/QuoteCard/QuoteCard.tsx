import { CalendarDays, Quote } from 'lucide-react';
import type { Quote as QuoteData } from '../../model/types';
import Panel from '../../../ui/Panel/Panel';
import s from './QuoteCard.module.css';
import Badge from '../../../ui/Badge/Badge';
import { categories } from '../../model/data';

interface QuoteCardProps {
  quote: QuoteData;
  isQuoteOfDay?: boolean;
}

export default function QuoteCard({ quote, isQuoteOfDay = false }: QuoteCardProps) {
  return (
    <Panel className={s.card}>
      <div className={s.header}>
        <Quote
          className={s.icon}
          size={36}
          fill="currentColor"
          aria-hidden="true"
        />
        <div className={s.badges}>
          {isQuoteOfDay ? (
            <Badge>
              <CalendarDays aria-hidden="true" />
              Цитата дня
            </Badge>
          ) : (
            [...new Set(quote.categories)].map((category) => (
              <Badge key={category}>
                {categories.find((item) => item.value === category)?.label ?? category}
              </Badge>
            ))
          )}
        </div>
      </div>
      <figure className={s.figure}>
        <blockquote className={s.text}>{quote.quote}</blockquote>
        <figcaption className={s.author}>— {quote.author}</figcaption>
      </figure>
    </Panel>
  );
}
