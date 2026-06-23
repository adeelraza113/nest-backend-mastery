import { PartialType } from '@nestjs/mapped-types';
import { CreateItemDto } from './create-item.dto';

// PartialType automatically saari fields ko optional (?) bana deta hai aur validations barkarar rakhta hai
export class UpdateItemDto extends PartialType(CreateItemDto) {}
