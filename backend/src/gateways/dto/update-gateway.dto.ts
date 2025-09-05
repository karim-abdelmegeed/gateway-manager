import { PartialType } from '@nestjs/mapped-types';
import { CreateGatewayDto } from './create-gateway.dto';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { GatewayStatusEnum } from '../enums/gateway-status.enum';
import { IsIPV4Unique } from '../validators/is-ipv4-unique.validator';
import { IsIPv4Valid } from '../validators/is-ipv4-valid.validator';

export class UpdateGatewayDto extends PartialType(CreateGatewayDto) {

  @IsOptional()
  id?: string;

  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsString()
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
