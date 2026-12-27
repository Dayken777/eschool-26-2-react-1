interface GreetingProps {
  name: string,
  hasChangedName: boolean,
}

export default function Greeting({name, hasChangedName}: GreetingProps) {
  return (
    <h2>
      Привет, {hasChangedName && 'у тебя поменялось имя, теперь ты'} <span className="highlight">{name}</span>!
    </h2>
  )
}
