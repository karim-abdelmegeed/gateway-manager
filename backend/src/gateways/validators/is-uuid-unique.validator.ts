import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";
import { Injectable } from "@nestjs/common";
import { DeviceService } from "src/devices/devices.service";

@ValidatorConstraint({ async: true })
@Injectable()
export class IsUUIDUniqueConstraint
  implements ValidatorConstraintInterface {
  constructor(private readonly deviceService: DeviceService) { }

  async validate(uid: string) {
    const existing = await this.deviceService.findByUid(uid);
    return !existing;
  }

  defaultMessage() {
    return "UID must be unique";
  }
}

export function IsUUIDUnique(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUUIDUniqueConstraint,
    });
  };
}
