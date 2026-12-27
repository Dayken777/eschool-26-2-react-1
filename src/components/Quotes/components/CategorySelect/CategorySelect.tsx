import Dropdown from '../../../ui/Dropdown/Dropdown';
import s from './CategorySelect.module.css';
import { categories } from '../../model/data';

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CategorySelect({ value, onChange }: CategorySelectProps) {
  return (
    <div className={s.category}>
      <Dropdown
        className={s.select}
        options={categories}
        value={value}
        onChange={onChange}
        aria-label="Категория цитаты"
      />
    </div>
  );
}
