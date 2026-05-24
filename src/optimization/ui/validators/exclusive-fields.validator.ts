import {
  Validate,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
  type ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'exclusiveFields' })
class ExclusiveFieldsConstraint implements ValidatorConstraintInterface {
  validate(_: unknown, args: ValidationArguments) {
    const [fields] = args.constraints as [string[]];
    const obj = args.object as Record<string, unknown>;
    const present = fields.filter((f) => obj[f] !== undefined && obj[f] !== null);

    return present.length <= 1;
  }

  defaultMessage(args: ValidationArguments) {
    const [fields] = args.constraints as [string[]];

    return `Only one of [${fields.join(', ')}] can be provided`;
  }
}

export const ExclusiveFields = (...fields: string[]) => Validate(ExclusiveFieldsConstraint, [fields]);
