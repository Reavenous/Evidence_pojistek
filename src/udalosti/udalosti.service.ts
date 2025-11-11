import { Injectable } from '@nestjs/common';
import { CreateUdalostiDto } from './dto/create-udalosti.dto';
import { UpdateUdalostiDto } from './dto/update-udalosti.dto';

@Injectable()
export class UdalostiService {
  create(createUdalostiDto: CreateUdalostiDto) {
    return 'This action adds a new udalosti';
  }

  findAll() {
    return `This action returns all udalosti`;
  }

  findOne(id: number) {
    return `This action returns a #${id} udalosti`;
  }

  update(id: number, updateUdalostiDto: UpdateUdalostiDto) {
    return `This action updates a #${id} udalosti`;
  }

  remove(id: number) {
    return `This action removes a #${id} udalosti`;
  }
}
