import Button from "../ui/Button/Button";
import Container from "../ui/Container/Container";
import Heading from "../ui/Heading/Heading";
import Section from "../ui/Section/Section";
import Card from "../ui/Card/Card";
import { cards } from "./model/data";
import s from './EscapePlaces.module.css'

export default function EscapePlaces() {
  return (
    <Section>
      <Container>
        <Heading>Карточки</Heading>
        <div className={s.grid}>
          {cards.map(({ id, hasButton, ...card }) => (
            <Card key={id} {...card}>
              {hasButton ? (
                <Button className={s.button}>
                  Выбрать
                </Button>
              ): (<span>Не доступно</span>)}
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}
