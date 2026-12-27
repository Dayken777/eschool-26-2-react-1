import { addresses } from '../../model/data';
import { deliveryTypes } from '../../model/constants';
import type { Delivery } from '../../model/types';
import s from './DeliveryOptions.module.css';
import Switcher from '../../../ui/Switcher/Switcher';
import Dropdown from '../../../ui/Dropdown/Dropdown';
import Input from '../../../ui/Input/Input';
import Checkbox from '../../../ui/Checkbox/Checkbox';
import Heading from '../../../ui/Heading/Heading';
import type { ReactNode } from 'react';

interface DeliveryOptionsProps {
  delivery: Delivery;
  onChange: (patch: Partial<Delivery>) => void;
  children?: ReactNode;
}

function DeliveryOptions({ delivery, onChange, children }: DeliveryOptionsProps) {
  return (
    <div className={s.panel}>
      <Heading
        as="h3"
        className={s.heading}
      >
        Получение
      </Heading>

      <Switcher
        options={deliveryTypes}
        value={delivery.type}
        onChange={(type) => onChange({ type, giftWrap: false })}
      />

      {delivery.type === 'courier' ? (
        <>
          <Input
            label="Адрес доставки *"
            type="text"
            name="address"
            autoComplete="street-address"
            value={delivery.address ?? ''}
            placeholder="Улица, дом, квартира"
            onChange={(event) => onChange({ address: event.target.value })}
          />
          <Checkbox
            label="Подарочная упаковка · +100 ₽"
            checked={delivery.giftWrap ?? false}
            onChange={(event) => onChange({ giftWrap: event.target.checked })}
          />
        </>
      ) : (
        <Dropdown
          label="Пункт выдачи *"
          options={addresses}
          placeholder="Выберите пункт выдачи"
          value={delivery.point ?? ''}
          onChange={(point) => {
            const address = addresses.find((address) => address.value === point);

            if (address) {
              onChange({ point: point, pointLabel: address.label });
            }
          }}
        />
      )}

      {children}
    </div>
  );
}

export default DeliveryOptions;
