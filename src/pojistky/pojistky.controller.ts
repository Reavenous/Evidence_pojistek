import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PojistkyService } from './pojistky.service';
import { CreatePojistkyDto } from './dto/create-pojistky.dto';
import { UpdatePojistkyDto } from './dto/update-pojistky.dto';

@Controller('pojistky')
export class PojistkyController {
  constructor(private readonly pojistkyService: PojistkyService) {}

  @Post()
  create(@Body() createPojistkyDto: CreatePojistkyDto) {
    return this.pojistkyService.create(createPojistkyDto);
  }

  @Get()
  findAll() {
    return this.pojistkyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pojistkyService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePojistkyDto: UpdatePojistkyDto) {
    return this.pojistkyService.update(+id, updatePojistkyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pojistkyService.remove(+id);
  }
}
