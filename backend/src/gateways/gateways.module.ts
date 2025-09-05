import { Module } from '@nestjs/common';
import { GatewaysService } from './gateways.service';
import { GatewaysController } from './gateways.controller';
import { GatewayRepository } from './Repositories/GatewayRepository';
import { IsSerialNumberUniqueConstraint } from './validators/is-serial-unique.validator';
import { IsIPV4UniqueConstraint } from './validators/is-ipv4-unique.validator';
import { IsIPv4Constraint } from './validators/is-ipv4-valid.validator';
import { IsUUIDUniqueConstraint } from './validators/is-uuid-unique.validator';
import { DevicesModule } from 'src/devices/devices.module';

@Module({
  imports: [DevicesModule],
  controllers: [GatewaysController],
  providers: [
    GatewaysService,
    IsIPV4UniqueConstraint,
    {
      provide: 'IGatewayRepository',
      useClass: GatewayRepository
    },
    IsSerialNumberUniqueConstraint,
    IsIPv4Constraint,
    IsUUIDUniqueConstraint
  ],
  exports: [GatewaysService, 'IGatewayRepository']
})
export class GatewaysModule { }
