import { IsString, IsNotEmpty, IsNumber, IsPositive, MinLength } from 'class-validator';

export class CreateItemDto {
  @IsString()
  @IsNotEmpty({ message: 'Title khali nahi ho sakta' })
  @MinLength(3, { message: 'Title kam az kam 3 characters ka hona chahiye' })
  title: string;

  @IsString()
  @IsNotEmpty({ message: 'Description zaroori hai' })
  description: string;

  @IsNumber()
  @IsPositive({ message: 'Price hamesha positive number honi chahiye' })
  price: number;
}