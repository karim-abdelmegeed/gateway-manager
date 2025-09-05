import { Module } from "@nestjs/common";
import { DatabaseSeeder } from "./database.seeder";
import { DeviceTypeSeeder } from "./device_type.seeder";
import { PrismaModule } from "src/prisma/prisma.module";
import { GatewaySeeder } from "./gateway.seeder";

@Module({
  imports: [PrismaModule],
  providers: [DatabaseSeeder, DeviceTypeSeeder, GatewaySeeder],
  exports: [DatabaseSeeder],
})
export class SeederModule {

}