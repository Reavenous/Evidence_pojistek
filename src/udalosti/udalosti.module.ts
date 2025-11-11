import { Module } from '@nestjs/common';
import { UdalostiService } from './udalosti.service';
import { UdalostiController } from './udalosti.controller';

@Module({
  controllers: [UdalostiController],
  providers: [UdalostiService],
})
export class UdalostiModule {}
