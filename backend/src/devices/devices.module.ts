import { Module } from '@nestjs/common';
import { DeviceService } from './devices.service';
import { DeviceRepository } from './DeviceRepository';

@Module({
  providers: [DeviceService,
    {
      provide: 'IDeviceRepository',
      useClass: DeviceRepository
    },
  ],
  exports: [DeviceService, 'IDeviceRepository']
})
export class DevicesModule { }
