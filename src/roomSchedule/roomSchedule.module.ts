import { Module } from '@nestjs/common';
import { RoomScheduleController } from './roomSchedule.controller.js';
import { RoomScheduleService } from './roomSchedule.service.js';

@Module({
  controllers: [RoomScheduleController],
  providers: [RoomScheduleService]
})
export class RoomScheduleModule {}
