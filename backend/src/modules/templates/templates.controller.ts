import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TEMPLATES } from './templates.data';

@Controller('templates')
@UseGuards(JwtAuthGuard)
export class TemplatesController {
  @Get()
  findAll() {
    return TEMPLATES;
  }
}
