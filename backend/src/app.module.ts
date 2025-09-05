import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { GatewaysModule } from './gateways/gateways.module';
import { SeederModule } from './seeds/seeder.module';
import { DevicesModule } from './devices/devices.module';

@Module({
  imports: [PrismaModule, GatewaysModule, DevicesModule, SeederModule],
})
export class AppModule { }
