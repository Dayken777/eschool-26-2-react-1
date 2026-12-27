import Button from "../../../ui/Button/Button";

interface ComponentProps {
  onNameChange: () => void,
}

export default function NameChangeButton({onNameChange}: ComponentProps) {
  return (
    <Button onClick={onNameChange}>
      Изменить имя
    </Button>
  )
}
