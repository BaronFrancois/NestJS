import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  root(): { message: string; swagger: string } {
    return {
      message: 'API NestJS Mongoose',
      swagger: '/api',
    };
  }

  @Get('status')
  status(): string {
    return this.appService.getHello();
  }
}
