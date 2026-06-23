import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('items') // Database mein table ka naam 'items' banega
export class ItemEntity {
  @PrimaryGeneratedColumn('uuid') // Auto-generated secure UUID string
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' }) // Long text ke liye
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 }) // Price structure: e.g., 99999999.99
  price: number;
}