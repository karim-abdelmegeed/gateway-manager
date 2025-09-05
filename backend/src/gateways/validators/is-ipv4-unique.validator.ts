import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";
import { Injectable } from '@nestjs/common';
import { GatewaysService } from "../gateways.service";

@ValidatorConstraint({ async: true })
@Injectable()
export class IsIPV4UniqueConstraint
  implements ValidatorConstraintInterface {
  constructor(private readonly gatewayService: GatewaysService) { }

  async validate(ip: string, args: ValidationArguments) {
    const dto: any = args.object;
    const currentId = dto?.id;
    console.log('Current ID:', currentId);
    const existing = await this.gatewayService.findByIPv4(ip);
    if (!existing) return true;
    if (currentId && existing.id === currentId) return true;

    return false;
  }

  defaultMessage() {
    return "IPv4 must be unique";
  }
}

export function IsIPV4Unique(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsIPV4UniqueConstraint,
    });
  };
}
