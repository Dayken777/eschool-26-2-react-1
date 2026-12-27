import Container from "../ui/Container/Container"
import s from "./Header.module.css"

export default function Header() {
  return (
    <header className={s.header}>
      <Container>
        <h1 className={s.title}>Это мой первый React-проект!</h1>
      </Container>
    </header>
  )
}
