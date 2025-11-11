// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PojistkyModule } from './pojistky/pojistky.module';
import { UdalostiModule } from './udalosti/udalosti.module';
import { Pojistka } from './pojistky/entities/pojistka.entity';
import { Udalost } from './udalosti/entities/udalost.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite', 
      entities: [Pojistka, Udalost], 
      synchronize: true, 
    }),
    

    PojistkyModule,
    UdalostiModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}