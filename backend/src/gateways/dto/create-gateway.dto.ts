import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { GatewayStatusEnum } from "../enums/gateway-status.enum";
import { IsIPv4Valid } from "../validators/is-ipv4-valid.validator";
import { IsSerialNumberUnique } from "../validators/is-serial-unique.validator";
import { IsIPV4Unique } from "../validators/is-ipv4-unique.validator";

export class CreateGatewayDto {
  @IsNotEmpty()
  @IsString()
  @IsSerialNumberUnique()
  serial_number: string

  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsIPv4Valid()
  @IsIPV4Unique()
  ipv4_address: string

  @IsOptional()
  @IsString()
  location: string

  @IsNotEmpty()
  @IsEnum(GatewayStatusEnum)
  status: string

}
