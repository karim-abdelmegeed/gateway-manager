import { PrismaService } from "src/prisma/prisma.service";
import { Injectable } from "@nestjs/common";
import { IDeviceRepository } from "./IDeviceRepository";

@Injectable()
export class DeviceRepository implements IDeviceRepository {
  constructor(private readonly prisma: PrismaService) { }
  async findByUid(uid: string) {
    return await this.prisma.device.findUnique({
      where: {
        uid
      }
    });
  }
  async getDevicesNumberByGatewayId(gateway_id: string): Promise<number> {
    return await this.prisma.device.count({
      where: {
        gateway_id
      }
    });
  }
}