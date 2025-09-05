
export interface IDeviceRepository {
  findByUid(uid: string)
  getDevicesNumberByGatewayId(gateway_id: string): Promise<number>
}