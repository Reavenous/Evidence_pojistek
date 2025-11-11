import { PartialType } from '@nestjs/swagger';
import { CreateUdalostiDto } from './create-udalosti.dto';

export class UpdateUdalostiDto extends PartialType(CreateUdalostiDto) {}
