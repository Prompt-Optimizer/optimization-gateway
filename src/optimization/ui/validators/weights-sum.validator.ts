import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

interface WeightedItem {
  weight?: number;
}

const isWeightedArray = (value: unknown): value is WeightedItem[] => Array.isArray(value);

export const WeightsSumToOne = (validationOptions?: ValidationOptions) => (object: object, propertyName: string) => {
  registerDecorator({
    name: 'weightsSumToOne',
    target: object.constructor,
    propertyName,
    options: {
      message: 'The sum of all criterion weights must equal 1',
      ...validationOptions,
    },
    validator: {
      validate(value: unknown, _args: ValidationArguments): boolean {
        if (!isWeightedArray(value)) return false;

        const sum = value.reduce((acc, { weight }) => acc + (typeof weight === 'number' ? weight : 0), 0);

        return Math.abs(sum - 1) < 0.001;
      },
    },
  });
};
