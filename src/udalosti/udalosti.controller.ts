import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UdalostiService } from './udalosti.service';
import { CreateUdalostiDto } from './dto/create-udalosti.dto';
import { UpdateUdalostiDto } from './dto/update-udalosti.dto';

@Controller('udalosti')
export class UdalostiController {
  constructor(private readonly udalostiService: UdalostiService) {}

  @Post()
  create(@Body() createUdalostiDto: CreateUdalostiDto) {
    return this.udalostiService.create(createUdalostiDto);
  }

  @Get()
  findAll() {
    return this.udalostiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.udalostiService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUdalostiDto: UpdateUdalostiDto) {
    return this.udalostiService.update(+id, updateUdalostiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.udalostiService.remove(+id);
  }
}
