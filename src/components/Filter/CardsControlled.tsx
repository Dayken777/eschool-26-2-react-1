import { X } from 'lucide-react';
import Button from '../ui/Button/Button';
import CardList from './components/CardList/CardList';
import Container from '../ui/Container/Container';
import Heading from '../ui/Heading/Heading';
import Input from '../ui/Input/Input';
import Section from '../ui/Section/Section';
import s from './Filter.module.css';
import { cards as initialCards } from './model/data';
import { useRef, useState } from 'react';
import Panel from '../ui/Panel/Panel';
import { filterCards } from './model/filterCards';

export default function CardsControlled() {
  const [query, setQuery] = useState('');
  const cards = filterCards(initialCards, query);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <Section>
      <Container>
        <Heading>Фильтр карточек - Контролируемый</Heading>
        <Panel className={s.search_wrapper}>
          <Input
            ref={inputRef}
            placeholder="Поиск..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button onClick={handleClear}>
            <X
              size={24}
              aria-hidden="true"
            />{' '}
            Очистить
          </Button>
        </Panel>
        {cards.length > 0 ? <CardList cards={cards} /> : <Panel>Ничего не найдено</Panel>}
      </Container>
    </Section>
  );
}
