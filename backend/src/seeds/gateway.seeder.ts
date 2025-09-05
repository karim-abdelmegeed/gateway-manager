import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class GatewaySeeder {
  constructor(private prisma: PrismaService,
  ) { }
  async seed(): Promise<void> {
    try {
      const gateways = [
        {
          serial_number: "SN-10001",
          name: "Main Gateway",
          ipv4_address: "192.168.1.10",
          location: "Cairo HQ",
          status: "active",
        },
        {
          serial_number: "SN-10002",
          name: "Backup Gateway",
          ipv4_address: "192.168.1.11",
          location: "Alexandria Branch",
          status: "inactive",
        },
        {
          serial_number: "SN-10003",
          name: "Test Gateway",
          ipv4_address: "192.168.1.12",
          location: "Lab Environment",
          status: "decommissioned",
        },
        {
          serial_number: "SN-10004",
          name: "Remote Gateway",
          ipv4_address: "192.168.1.13",
          location: "Dubai Office",
          status: "decommissioned",
        },
        {
          serial_number: "SN-10005",
          name: "Edge Gateway",
          ipv4_address: "192.168.1.14",
          location: "Data Center",
          status: "active",
        },
      ];
      await this.prisma.gateway.createMany({ data: gateways });

    } catch (e) {
      throw e;
    }
  }
}