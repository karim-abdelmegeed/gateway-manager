import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors } from '@nestjs/common';
import { GatewaysService } from './gateways.service';
import { CreateGatewayDto } from './dto/create-gateway.dto';
import { UpdateGatewayDto } from './dto/update-gateway.dto';
import { LogInterceptor } from 'src/interceptors/log.interceptors';
import { CreateGatewayDeviceDto } from './dto/create-gateway-device.dto';
import { InjectInterceptor } from 'src/interceptors/inject.interceptors';

@Controller('gateways')
export class GatewaysController {
  constructor(private readonly gatewaysService: GatewaysService) { }

  @UseInterceptors(LogInterceptor)
  @Post()
  create(@Body() createGatewayDto: CreateGatewayDto) {
    return this.gatewaysService.create(createGatewayDto);
  }

  @Get()
  findAll() {
    return this.gatewaysService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gatewaysService.findOne(id);
  }

  @UseInterceptors(LogInterceptor, InjectInterceptor)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGatewayDto: UpdateGatewayDto) {
    return this.gatewaysService.update(id, updateGatewayDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gatewaysService.remove(id);
  }

  @Post(':id/devices')
  attachGatewayDevice(@Param('id') id: string, @Body() createGatewayDeviceDto: CreateGatewayDeviceDto) {
    return this.gatewaysService.attachGatewayDevice(id, createGatewayDeviceDto);
  }
  @Delete(':id/devices/:deviceId')
  removeDeviceFromGateway(@Param('id') id: string, @Param('deviceId') deviceId: string) {
    return this.gatewaysService.removeDeviceFromGateway(id, deviceId);
  }
}
