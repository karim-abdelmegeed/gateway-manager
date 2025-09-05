import { Inject, Injectable } from '@nestjs/common';
import { DeviceRepository } from './DeviceRepository';

@Injectable()
export class DeviceService {
  constructor(@Inject('IDeviceRepository') private readonly deviceRepository: DeviceRepository) { }
  async findByUid(uid: string): Promise<boolean> {
    const device = await this.deviceRepository.findByUid(uid)
    return device ? true : false;
  }
  async getDevicesNumberByGatewayId(gateway_id: string): Promise<number> {
    return await this.deviceRepository.getDevicesNumberByGatewayId(gateway_id);
  }

}

