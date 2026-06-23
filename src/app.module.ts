import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemsModule } from './items/items.module';

@Module({
  imports: [
    // 1. Load .env file globally
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. Async Configuration for Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        autoLoadEntities: true, // Automatically loads items.entity.ts files
        synchronize: true, // Automatically syncs database schema with your code (Don't use true in real production!)
        ssl: {
          rejectUnauthorized: false, // Required for secure connections to cloud databases like Neon/DigitalOcean
        },
      }),
    }),

    ItemsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}