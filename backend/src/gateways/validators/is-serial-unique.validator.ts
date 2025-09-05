import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";
import { Injectable } from "@nestjs/common";
import { GatewaysService } from "../gateways.service";

@ValidatorConstraint({ async: true })
@Injectable()
export class IsSerialNumberUniqueConstraint
  implements ValidatorConstraintInterface {
  constructor(private readonly gatewayService: GatewaysService) { }

  async validate(serial: string) {
    const existing = await this.gatewayService.findBySerial(serial);
    return !existing;
  }

  defaultMessage() {
    return "Serial number must be unique";
  }
}

export function IsSerialNumberUnique(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsSerialNumberUniqueConstraint,
    });
  };
}
