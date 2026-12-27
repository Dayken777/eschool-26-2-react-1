import { useState } from 'react';
import Section from '../ui/Section/Section';
import Greeting from './components/Greeting/Greeting';
import Container from '../ui/Container/Container';
import NameChangeButton from './components/NameChangeButton/NameChangeButton';
import { getRandomName } from './model/getRandomName';
import s from './GreetingSection.module.css';


export default function GreetingSection() {
  const [name, setName] = useState(() => getRandomName());
  const [hasChangedName, setHasChangedName] = useState(false);

  const changeName = () => {
    setHasChangedName(true);
    setName(getRandomName(name));
  };

  return (
    <Section>
      <Container className={s.container}>
        <div className={s.content}>
          <Greeting
            name={name}
            hasChangedName={hasChangedName}
          />
          <NameChangeButton onNameChange={changeName} />
        </div>
      </Container>
    </Section>
  );
}
