import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RoomScheduleModule } from './roomSchedule/roomSchedule.module.js';
import { RoomsModule } from './rooms/rooms.module.js';

@Module({
  imports: [RoomScheduleModule, RoomsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
