import { Injectable } from "@nestjs/common";
import { DeviceTypeSeeder } from "./device_type.seeder";
import { SeederInterface } from "./interfaces/seeder.interface";
import { GatewaySeeder } from "./gateway.seeder";

@Injectable()
export class DatabaseSeeder implements SeederInterface {
  constructor(private readonly deviceTypeSeeder: DeviceTypeSeeder,
    private readonly gatewaySeeder: GatewaySeeder
  ) { }
  async seed(): Promise<void> {
    await this.deviceTypeSeeder.seed();
    await this.gatewaySeeder.seed();
  }
}