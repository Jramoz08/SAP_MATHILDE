import { Module } from '@nestjs/common';
import { SpacelistController } from './spacelist.controller';
import { SpacelistService } from './spacelist.service';

@Module({
  controllers: [SpacelistController],
  providers: [SpacelistService],
})
export class SpacelistModule {}
