import { PartialType } from '@nestjs/swagger';
import { CreatePojistkyDto } from './create-pojistky.dto';

export class UpdatePojistkyDto extends PartialType(CreatePojistkyDto) {}
