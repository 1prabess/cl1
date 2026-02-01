import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDefined, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { CreateProfileDto } from 'src/profile/dtos/create-profile.dto';

export class CreateStudentDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @ApiProperty({
    description: 'Student unique id',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Student name',
    example: 'Prabesh',
  })
  @IsDefined()
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: 'Profile information for the student',
    type: CreateProfileDto,
  })
  @IsOptional()
  profile?: CreateProfileDto;
}
