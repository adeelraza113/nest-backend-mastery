import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Pure application par validation apply karne ke liye
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Agar request mein extra fields aayin jo DTO mein nahi hain, to unhe auto-remove kar dega
    forbidNonWhitelisted: true, // Agar extra fields aayin to request hi reject kar dega (Bad Request)
    transform: true, // Incoming payloads ko automatically unki TypeScript types mein convert kar dega
  }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
