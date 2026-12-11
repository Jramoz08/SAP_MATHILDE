import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { SpacelistModule } from './public/services/spacelist/spacelist.module';

@Module({
  imports: [PrismaModule, SpacelistModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
