import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ScheduleModule } from './schedule/schedule.module.js';
import { RoomsModule } from './rooms/rooms.module.js';

@Module({
  imports: [ScheduleModule, RoomsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
