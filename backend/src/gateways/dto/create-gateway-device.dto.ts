import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { GatewayDeviceStatusEnum } from "../enums/device-status.enum";
import { IsUUIDUnique } from "../validators/is-uuid-unique.validator";

export class CreateGatewayDeviceDto {
  @IsNotEmpty()
  @IsString()
  @IsUUIDUnique()
  uid: string

  @IsNotEmpty()
  @IsString()
  vendor: string

  @IsOptional()
  @IsString()
  gateway_id: string

  @IsNotEmpty()
  @IsNumber()
  device_type_id: number

  @IsNotEmpty()
  @IsEnum(GatewayDeviceStatusEnum)
  status: string

}
