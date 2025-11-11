import { Module } from '@nestjs/common';
import { PojistkyService } from './pojistky.service';
import { PojistkyController } from './pojistky.controller';

@Module({
  controllers: [PojistkyController],
  providers: [PojistkyService],
})
export class PojistkyModule {}
