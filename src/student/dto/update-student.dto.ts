import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateStudentDto {
  @IsOptional()
  @IsInt()
  @ApiProperty({
    description: 'Student unique id',
    example: 1,
  })
  id?: number;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: 'Student name',
    example: 'John',
  })
  name?: string;
}
