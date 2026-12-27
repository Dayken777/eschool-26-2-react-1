import { RotateCcw, ShoppingBag } from 'lucide-react';
import Button from '../../../ui/Button/Button';
import Heading from '../../../ui/Heading/Heading';
import s from './OrderSummary.module.css';

interface OrderSummaryProps {
  booksCount: number;
  total: number;
  onSubmit: () => void;
  onReset: () => void;
  submitDisabled?: boolean;
}

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} ₽`;

export default function OrderSummary({
  booksCount,
  total,
  onSubmit,
  onReset,
  submitDisabled,
}: OrderSummaryProps) {
  return (
    <div className={s.summary}>
      <Heading
        as="h3"
        className={s.heading}
      >
        Ваш заказ
      </Heading>

      <dl className={s.details}>
        <div className={s.row}>
          <dt>Количество книг</dt>
          <dd>{booksCount}</dd>
        </div>
      </dl>

      <p className={s.total}>Итого — {formatPrice(total)}</p>

      <div className={s.actions}>
        <Button
          disabled={submitDisabled || false}
          title={
            submitDisabled == true
              ? 'Необходимо заполнить адрес и выбрать хотя бы одну книгу!'
              : 'Заказать'
          }
          onClick={onSubmit}
        >
          <ShoppingBag
            size={20}
            aria-hidden="true"
          />
          Оформить заказ
        </Button>
        <Button
          className={`${s.button} ${s.reset}`}
          onClick={onReset}
        >
          <RotateCcw
            size={20}
            aria-hidden="true"
          />
          Сбросить
        </Button>
      </div>
    </div>
  );
}
