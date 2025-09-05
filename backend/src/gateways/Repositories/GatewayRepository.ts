import { PrismaService } from "src/prisma/prisma.service";
import { CreateGatewayDto } from "../dto/create-gateway.dto";
import { IGatewayRepository } from "../interfaces/IGatewayRepository";
import { UpdateGatewayDto } from "../dto/update-gateway.dto";
import { Injectable, NotFoundException } from "@nestjs/common";
import { Gateway } from "../entities/gateway.entity";
import { CreateGatewayDeviceDto } from "../dto/create-gateway-device.dto";

@Injectable()
export class GatewayRepository implements IGatewayRepository {
  constructor(private readonly prisma: PrismaService) { }
  async create(createGatewayDto: CreateGatewayDto): Promise<Gateway> {
    return await this.prisma.gateway.create({
      data: {
        name: createGatewayDto.name,
        serial_number: createGatewayDto.serial_number,
        ipv4_address: createGatewayDto.ipv4_address,
        location: createGatewayDto.location,
        status: createGatewayDto.status
      }
    })
  }

  async findAll(): Promise<Gateway[]> {
    return await this.prisma.gateway.findMany();
  }

  async findOne(id: string): Promise<Gateway> {
    const gateway = await this.prisma.gateway.findFirst({
      where: { id },
    });
    if (!gateway) {
      throw new NotFoundException(`Gateway is not found`);
    }
    return await this.prisma.gateway.findUnique({
      where: {
        id
      }
    });
  }

  async update(id: string, updateGatewayDto: UpdateGatewayDto): Promise<Gateway> {
    return await this.prisma.gateway.update({
      where: {
        id
      }, data: {
        name: updateGatewayDto.name,
        ipv4_address: updateGatewayDto.ipv4_address,
        location: updateGatewayDto.location,
        status: updateGatewayDto.status
      }
    })

  }

  async remove(id: string): Promise<void> {
    const gateway = await this.prisma.gateway.findFirst({
      where: { id },
    });
    if (!gateway) {
      throw new NotFoundException(`Gateway is not found`);
    }
    await this.prisma.gatewayLog.deleteMany({
      where: {
        gateway_id: id
      }
    })

    await this.prisma.gateway.delete({
      where: {
        id
      }
    })
  }

  async findBySerial(serial_number: string): Promise<Gateway> {
    return await this.prisma.gateway.findUnique({
      where: {
        serial_number
      }
    });
  }

  async findByIPv4(ipv4_address: string): Promise<Gateway> {
    return await this.prisma.gateway.findUnique({
      where: {
        ipv4_address
      }
    });
  }
  async attachGatewayDevice(id: string, createGatewayDevice: CreateGatewayDeviceDto): Promise<Gateway> {
    await this.prisma.device.create({
      data: {
        gateway_id: id,
        uid: createGatewayDevice.uid,
        vendor: createGatewayDevice.vendor,
        status: createGatewayDevice.status,
        device_type_id: createGatewayDevice.device_type_id
      }
    });
    return await this.prisma.gateway.findUnique({
      where: { id },
      include: {
        device: true
      }
    });
  }

  async removeDeviceFromGateway(gatewayId: string, deviceId: string): Promise<void> {
    const device = await this.prisma.device.findFirst({
      where: { id: deviceId, gateway_id: gatewayId },
    });
    if (!device) {
      throw new NotFoundException(`Device ${deviceId} not found in Gateway ${gatewayId}`);
    }
    await this.prisma.device.update({
      where: { id: deviceId },
      data: {
        gateway_id: null
      }
    });
  }

}