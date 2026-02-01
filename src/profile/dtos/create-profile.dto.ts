import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProfileDto {
  @ApiPropertyOptional({
    description: 'A short biography of the student',
    example: 'I love coding and learning new things',
  })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional({
    description: 'URL of the student avatar/profile picture',
    example: 'https://example.com/avatar.png',
  })
  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @ApiPropertyOptional({
    description: 'Date of birth of the student',
    example: '2000-05-15',
    type: String,
  })
  @IsOptional()
  @IsString()
  dateOfBirth?: Date;
}
