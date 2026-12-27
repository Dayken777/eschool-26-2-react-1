import { useState } from 'react';
import { useQuotes } from './hooks/useQuotes';
import { Shuffle } from 'lucide-react';
import Button from '../ui/Button/Button';
import Container from '../ui/Container/Container';
import Heading from '../ui/Heading/Heading';
import Section from '../ui/Section/Section';
import CategorySelect from './components/CategorySelect/CategorySelect';
import QuoteCard from './components/QuoteCard/QuoteCard';
import s from './Quotes.module.css';

export default function Quotes() {
  const [category, setCategory] = useState('all');
  const { quote, isQuoteOfDay, status, error, getRandomQuote, getQuoteByCategory } = useQuotes();

  const handleRandomQuote = () => {
    setCategory('all');
    getRandomQuote();
  };

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    if (nextCategory === 'all') {
      getRandomQuote();
    } else {
      getQuoteByCategory(nextCategory);
    }
  };

  return (
    <Section>
      <Container>
        <Heading>Цитаты</Heading>
        <div className={s.content}>
          <div className={s.toolbar}>
            <CategorySelect
              value={category}
              onChange={handleCategoryChange}
            />
            <Button className={s.button} onClick={handleRandomQuote}>
              <Shuffle
                size={20}
                aria-hidden="true"
              />
              Получить случайную цитату
            </Button>
          </div>
          {status === 'loading' && <p role="status">Загружаем цитату…</p>}
          {status === 'error' && (
            <p role="alert">{error}</p>
          )}
          {status === 'success' && quote && <QuoteCard quote={quote} isQuoteOfDay={isQuoteOfDay} />}
        </div>
      </Container>
    </Section>
  );
}
