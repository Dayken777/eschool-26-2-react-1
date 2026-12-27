import { BookOpen } from 'lucide-react';
import s from './BookCard.module.css';
import Counter from '../../../ui/Counter/Counter';
import Switcher from '../../../ui/Switcher/Switcher';
import { bookCovers, bookTypes } from '../../model/constants';
import type { Book } from '../../model/types';

interface BookCardProps {
  book: Book;
  onChange: (patch: Partial<Pick<Book, 'qty' | 'type' | 'cover'>>) => void;
}

export default function BookCard({ book, onChange }: BookCardProps) {
  return (
    <article className={s.card}>
      <div className={s.header}>
        <BookOpen
          className={s.icon}
          size={24}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <div className={s.info}>
          <h3 className={s.title}>{book.title}</h3>
          <p className={s.author}>Автор: {book.author}</p>
        </div>

        <span className={s.price}>{book.price} ₽</span>
      </div>

      <Switcher
        label="Тип"
        options={bookTypes}
        value={book.type}
        onChange={(type) => onChange({ type, cover: 'soft' })}
      />

      {book.type === 'paper' && (
        <Switcher
          label="Формат"
          options={bookCovers}
          value={book.cover ?? 'soft'}
          onChange={(cover) => onChange({ cover })}
        />
      )}

      <div className={s.footer}>
        <span className={s.label}>Количество *</span>
        <Counter
          value={book.qty}
          min={0}
          onChange={(qty) => onChange({ qty })}
        />
      </div>
    </article>
  );
}
