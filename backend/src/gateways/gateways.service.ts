import { ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { CreateGatewayDto } from './dto/create-gateway.dto';
import { UpdateGatewayDto } from './dto/update-gateway.dto';
import { GatewayRepository } from './Repositories/GatewayRepository';
import { GatewayDto } from './dto/gateway.dto';
import { plainToInstance } from 'class-transformer';
import { CreateGatewayDeviceDto } from './dto/create-gateway-device.dto';
import { DeviceService } from 'src/devices/devices.service';
import { Gateway } from './entities/gateway.entity';

@Injectable()
export class GatewaysService {
  constructor(@Inject('IGatewayRepository') private readonly gatewayRepository: GatewayRepository,
    private readonly deviceService: DeviceService) { }
  async create(createGatewayDto: CreateGatewayDto) {
    const gateway = await this.gatewayRepository.create(createGatewayDto)
    return plainToInstance(GatewayDto, gateway, { excludeExtraneousValues: true })
  }

  async findAll() {
    const gateways = await this.gatewayRepository.findAll();
    return plainToInstance(GatewayDto, gateways, { excludeExtraneousValues: true })
  }

  async findOne(id: string) {
    const gateway = await this.gatewayRepository.findOne(id);
    return plainToInstance(GatewayDto, gateway, { excludeExtraneousValues: true })
  }

  async update(id: string, updateGatewayDto: UpdateGatewayDto) {
    const gateway = await this.gatewayRepository.update(id, updateGatewayDto);
    return plainToInstance(GatewayDto, gateway, { excludeExtraneousValues: true })
  }

  async remove(id: string): Promise<void> {
    return await this.gatewayRepository.remove(id);
  }

  async findBySerial(serial: string): Promise<boolean> {
    const gateway = await this.gatewayRepository.findBySerial(serial)
    return gateway ? true : false;
  }
  async findByIPv4(ipv4_address: string): Promise<Gateway> {
    const gateway = await this.gatewayRepository.findByIPv4(ipv4_address)
    return gateway ? gateway : null;
  }
  async attachGatewayDevice(id: string, createGatewayDevice: CreateGatewayDeviceDto) {
    const devicesCount = await this.deviceService.getDevicesNumberByGatewayId(id);
    if (devicesCount >= 10) {
      throw new ForbiddenException('A gateway cannot have more than 10 devices');
    }
    const gateway = await this.gatewayRepository.attachGatewayDevice(id, createGatewayDevice)
    return plainToInstance(GatewayDto, gateway, { excludeExtraneousValues: true })

  }
  async removeDeviceFromGateway(gatewayId: string, deviceId: string) {
    return await this.gatewayRepository.removeDeviceFromGateway(gatewayId, deviceId);
  }

}

