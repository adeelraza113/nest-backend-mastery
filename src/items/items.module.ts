import { Module } from '@nestjs/common';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';
import { ItemEntity } from './item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([ItemEntity]), // Is core method se Repository enable hoti hai
  ],
  controllers: [ItemsController],
  providers: [ItemsService],
})
export class ItemsModule {}
