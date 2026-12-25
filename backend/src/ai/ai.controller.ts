import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service.js';
import { GenerateTokohDto } from './dto/generate-tokoh.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-tokoh')
  async generateTokoh(@Body() dto: GenerateTokohDto) {
    const hasil = await this.aiService.generateTokoh(dto.deskripsi);

    return {
      message: 'Draf tokoh berhasil dibuat',
      data: hasil,
    };
  }
}
