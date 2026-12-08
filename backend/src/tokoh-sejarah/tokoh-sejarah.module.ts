import { Module } from '@nestjs/common';
import { TokohSejarahService } from './tokoh-sejarah.service.js';
import { TokohSejarahController } from './tokoh-sejarah.controller.js';

@Module({
  controllers: [TokohSejarahController],
  providers: [TokohSejarahService],
})
export class TokohSejarahModule {}