import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItemEntity } from './item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class ItemsService {
  // Repository Pattern: We inject the built-in TypeORM Repository for our Entity
  constructor(
    @InjectRepository(ItemEntity)
    private readonly itemRepository: Repository<ItemEntity>,
  ) {}

  // 1. Get All Items from Database
  async findAll(): Promise<ItemEntity[]> {
    return await this.itemRepository.find();
  }

  // 2. Get Single Item by ID from Database
  async findOne(id: string): Promise<ItemEntity> {
    const item = await this.itemRepository.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found on database`);
    }
    return item;
  }

  // 3. Create and Save New Item in Database
  async create(createItemDto: CreateItemDto): Promise<ItemEntity> {
    // Repository.create() fields match karta hai lekin DB par save nahi karta (sirf instance banata hai)
    const newItem = this.itemRepository.create(createItemDto);
    // Repository.save() actual SQL INSERT query chalata hai cloud DB par
    return await this.itemRepository.save(newItem);
  }
  // 4. Update an Item
  async update(id: string, updateItemDto: UpdateItemDto): Promise<ItemEntity> {
    // Pehle check karenge ke item exist karta bhi hai ya nahi
    const item = await this.findOne(id);

    // Object.assign purane data ke upar naya data merge kar deta hai
    Object.assign(item, updateItemDto);

    return await this.itemRepository.save(item);
  }

  // 5. Delete an Item
  async remove(id: string): Promise<{ message: string }> {
    const item = await this.findOne(id); // Check if exists
    await this.itemRepository.remove(item);

    return { message: `Item with ID ${id} successfully deleted` };
  }
}
