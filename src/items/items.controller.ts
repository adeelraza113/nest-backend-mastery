// eslint-disable-next-line prettier/prettier
import {Controller, Get, Post, Patch, Delete, Body, Param, ParseUUIDPipe,} from '@nestjs/common';
import { ItemsService } from './items.service';
import { ItemEntity } from './item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Controller('items') // Yeh is controller ka base route banata hai: /items
export class ItemsController {
  // Dependency Injection: NestJS automatically creates instance of ItemsService
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async getAllItems(): Promise<ItemEntity[]> {
    return await this.itemsService.findAll();
  }

  @Get(':id')
  async getItemById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ItemEntity> {
    return await this.itemsService.findOne(id);
  }

  @Post()
  async createItem(@Body() createItemDto: CreateItemDto): Promise<ItemEntity> {
    return await this.itemsService.create(createItemDto);
  }

  @Patch(':id')
  async updateItem(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateItemDto: UpdateItemDto,
  ): Promise<ItemEntity> {
    return await this.itemsService.update(id, updateItemDto);
  }

  // DELETE /items/:id
  @Delete(':id')
  async deleteItem(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<{ message: string }> {
    return await this.itemsService.remove(id);
  }
}

