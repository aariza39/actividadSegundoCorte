import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UnoModule } from './uno/uno.module';
import { MundialModule } from './mundial/mundial.module';

@Module({
  imports: [UnoModule, MundialModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
