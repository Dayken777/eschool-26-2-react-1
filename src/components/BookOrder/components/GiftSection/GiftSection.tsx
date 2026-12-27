import Checkbox from '../../../ui/Checkbox/Checkbox';
import Textarea from '../../../ui/Textarea/Textarea';
import s from './GiftSection.module.css';

interface GiftSectionProps {
  isGift: boolean;
  giftNote: string;
  onChange: (patch: { isGift?: boolean; giftNote?: string }) => void;
}

export default function GiftSection({ isGift, giftNote, onChange }: GiftSectionProps) {
  return (
    <div className={s.section}>
      <Checkbox
        label="Это подарок"
        name="isGift"
        checked={isGift}
        onChange={(e) => onChange({ isGift: e.target.checked })}
      />

      {isGift && (
        <Textarea
          label="Подпись на открытке"
          name="giftNote"
          rows={3}
          placeholder="Для новых историй и открытий!"
          value={giftNote}
          onChange={(e) => onChange({ giftNote: e.target.value })}
        />
      )}
    </div>
  );
}
