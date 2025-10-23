import { Module } from '@nestjs/common';
import { UnoService } from './uno.service';
import { UnoController } from './uno.controller';

@Module({
  providers: [UnoService],
  controllers: [UnoController]
})
export class UnoModule {}
