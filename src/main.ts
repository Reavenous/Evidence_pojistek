// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Zapnutí validace (pro DTO, které vygenerovalo CLI)
  app.useGlobalPipes(new ValidationPipe());

  // Konfigurace Swaggeru
  const config = new DocumentBuilder()
    .setTitle('API Evidence Pojistek')
    .setDescription('Dokumentace pro REST API školního projektu evidence pojistek a událostí.')
    .setVersion('1.0')
    .addTag('pojistky', 'Správa pojistek')
    .addTag('udalosti', 'Správa pojistných událostí')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  // Nastavení cesty, kde poběží Swagger UI
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`Aplikace běží na: http://localhost:3000`);
  console.log(`Swagger UI dostupné na: http://localhost:3000/api`);
}
bootstrap();