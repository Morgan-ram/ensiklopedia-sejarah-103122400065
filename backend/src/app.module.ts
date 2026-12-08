import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TokohSejarahModule } from './tokoh-sejarah/tokoh-sejarah.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [TokohSejarahModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
