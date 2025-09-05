import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class DeviceTypeSeeder {
  private logger = new Logger(DeviceTypeSeeder.name);
  constructor(private prisma: PrismaService,
  ) { }
  async seed(): Promise<void> {
    try {
      this.logger.log("check if database has data");
      const count = await this.prisma.deviceType.count();
      if (count > 0) {
        await this.deleteOldData();
      } else {
      } await this.insertNewData();
    } catch (e) {
      throw e;
    }
  }
  async deleteOldData(): Promise<void> {
    await this.prisma.deviceType.deleteMany();
  }
  async insertNewData(): Promise<void> {
    const deviceTypes = [
      { name: "Controller" },
      { name: "Actuator" },
      { name: "Sensor" }
    ];
    await this.prisma.deviceType.createMany({ data: deviceTypes });
    this.logger.warn("Device Types are inserted to database")
  }
}