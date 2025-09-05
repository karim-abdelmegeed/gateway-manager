import { Expose } from "class-transformer"

export class GatewayDto {
  @Expose()
  id: string
  @Expose()
  serial_number: string
  @Expose()
  name: string
  @Expose()
  ipv4_address: string
  @Expose()
  location: string
  @Expose()
  status: string
  @Expose()
  device: any

}