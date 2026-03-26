import { ValueObject } from '@shared/domain/value-object.base';

export interface MoneyProps {
  amount: number;
  currency: string;
}

export class Money extends ValueObject<MoneyProps> {
  protected validate(props: MoneyProps): void {
    if (props.amount === undefined || props.amount === null) {
      throw new Error('Money amount is required');
    }
    if (props.amount < 0) {
      throw new Error('Money amount cannot be negative');
    }
    if (!props.currency || props.currency.trim().length !== 3) {
      throw new Error('Currency must be a valid 3-letter ISO code (e.g. USD)');
    }
  }

  get amount(): number {
    return this._value.amount;
  }

  get currency(): string {
    return this._value.currency.toUpperCase();
  }

  static create(amount: number, currency: string): Money {
    return new Money({ amount, currency: currency.toUpperCase() });
  }
}
