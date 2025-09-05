import { CreateGatewayDeviceDto } from "../dto/create-gateway-device.dto";
import { CreateGatewayDto } from "../dto/create-gateway.dto";
import { UpdateGatewayDto } from "../dto/update-gateway.dto";
import { Gateway } from "../entities/gateway.entity";

export interface IGatewayRepository {
  create(createGatewayDto: CreateGatewayDto): Promise<Gateway>
  findAll(): Promise<Gateway[]>
  findOne(id: string): Promise<Gateway>
  update(id: string, updateGatewayDto: UpdateGatewayDto): Promise<Gateway>
  remove(id: string): Promise<void>
  findBySerial(serial: string): Promise<Gateway>
  findByIPv4(ip: string): Promise<Gateway>
  attachGatewayDevice(id: string, createGatewayDevice: CreateGatewayDeviceDto): Promise<Gateway>
  removeDeviceFromGateway(gatewayId: string, deviceId: string): Promise<void>
}