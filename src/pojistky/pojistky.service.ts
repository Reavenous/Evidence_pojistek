import { Injectable } from '@nestjs/common';
import { CreatePojistkyDto } from './dto/create-pojistky.dto';
import { UpdatePojistkyDto } from './dto/update-pojistky.dto';

@Injectable()
export class PojistkyService {
  create(createPojistkyDto: CreatePojistkyDto) {
    return 'This action adds a new pojistky';
  }

  findAll() {
    return `This action returns all pojistky`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pojistky`;
  }

  update(id: number, updatePojistkyDto: UpdatePojistkyDto) {
    return `This action updates a #${id} pojistky`;
  }

  remove(id: number) {
    return `This action removes a #${id} pojistky`;
  }
}
