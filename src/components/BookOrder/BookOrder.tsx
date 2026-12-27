import { useState } from 'react';
import Section from '../ui/Section/Section';
import Container from '../ui/Container/Container';
import s from './BookOrder.module.css';
import Heading from '../ui/Heading/Heading';
import BookCard from './components/BookCard/BookCard';
import { addresses, books as initialBooks, delivery as initialDelivery } from './model/data';
import type { Book, Delivery } from './model/types';
import DeliveryOptions from './components/DeliveryOptions/DeliveryOptions';
import GiftSection from './components/GiftSection/GiftSection';
import OrderSummary from './components/OrderSummary/OrderSummary';
import { getBooksCount, getPrice } from './model/orderUtils';

export default function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  const booksCount = getBooksCount(books);
  const total = getPrice(books, delivery);

  function handleBookChange(id: number, patch: Partial<Pick<Book, 'qty' | 'type' | 'cover'>>) {
    setBooks((previousBooks) =>
      previousBooks.map((book) => (book.id === id ? { ...book, ...patch } : book)),
    );

    setSent(false);
  }

  function handleDeliveryChange(patch: Partial<Delivery>) {
    setDelivery((previousDelivery) => ({
      ...previousDelivery,
      ...patch,
    }));

    setSent(false);
  }

  function handleGiftChange(patch: { isGift?: boolean; giftNote?: string }) {
    if (patch.isGift !== undefined) {
      setIsGift(patch.isGift);
    }

    if (patch.giftNote !== undefined) {
      setGiftNote(patch.giftNote);
    }

    setSent(false);
  }

  function handleSubmit() {
    setSent(true);
  }

  const handleReset = () => {
    setBooks(initialBooks);
    setDelivery(initialDelivery);
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  };

  const isSubmitDisabled =
    booksCount === 0 || (delivery.type === 'courier' ? !delivery.address?.trim() : !delivery.point);

  const order = {
    books: books
      .filter((book) => book.qty > 0)
      .map(({ cover, ...book }) => (book.type === 'paper' ? { ...book, cover } : book)),
    delivery:
      delivery.type === 'courier'
        ? {
            type: delivery.type,
            address: delivery.address,
            giftWrap: delivery.giftWrap,
          }
        : {
            type: delivery.type,
            point: delivery.point,
            pointLabel: addresses.find((address) => address.value === delivery.point)?.label,
          },
    isGift,
    ...(isGift ? { giftNote } : {}),
    booksCount: booksCount,
    total: total,
  };

  return (
    <Section>
      <Container>
        <Heading>Заказ книг</Heading>
        <div className={s.order_wrapper}>
          <div className={s.grid}>
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onChange={(patch) => handleBookChange(book.id, patch)}
              />
            ))}
          </div>
          <div className={s.footer}>
            <DeliveryOptions
              delivery={delivery}
              onChange={(patch) => handleDeliveryChange(patch)}
            >
              <GiftSection
                giftNote={giftNote}
                isGift={isGift}
                onChange={(patch) => handleGiftChange(patch)}
              />
            </DeliveryOptions>
            <OrderSummary
              booksCount={booksCount}
              total={total}
              onReset={handleReset}
              onSubmit={handleSubmit}
              submitDisabled={isSubmitDisabled}
            />
          </div>
        </div>
        {sent && <pre className={s.result_api}>{JSON.stringify(order, null, 2)}</pre>}
      </Container>
    </Section>
  );
}
