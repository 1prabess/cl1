import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { Student } from './student.entity';
import { CreateStudentDto, UpdateStudentDto } from './dto';
import { CACHE_MANAGER, CacheInterceptor } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Throttle } from '@nestjs/throttler';
import { LoggerInterceptor } from 'src/interceptors/logger/logger.interceptor';
import { SuccessInterceptor } from 'src/interceptors/success/success.interceptor';
import { AuthGuard } from 'src/guards/auth/auth.guard';
import { SuccessMessage } from 'src/common/decorators/success-message.decorator';

@Controller('students')
export class StudentController {
  constructor(
    private readonly studentService: StudentService,
    @Inject(CACHE_MANAGER)
    private cacheManger: Cache,
  ) {}

  private async invalidateCaches(id?: number) {
    await this.cacheManger.del('/students');

    if (id !== undefined) {
      await this.cacheManger.del(`/students/${id}`);
    }
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @SuccessMessage('Students fetched successfully')
  async getStudents(): Promise<Student[]> {
    return this.studentService.getStudents();
  }

  @Get('/:id')
  @UseInterceptors(CacheInterceptor)
  @UseGuards(AuthGuard)
  @SuccessMessage('Student fetched successfully')
  async getStudent(@Param('id', ParseIntPipe) id: number): Promise<Student> {
    return this.studentService.getStudent(id);
  }

  @Post()
  @Throttle({ default: { limit: 10, ttl: 60 * 1000 } })
  @UseInterceptors(LoggerInterceptor)
  @SuccessMessage('Student created successfully')
  async createStudent(@Body() body: CreateStudentDto): Promise<Student> {
    const student = await this.studentService.createStudent(body);
    await this.invalidateCaches();
    return student;
  }

  @Put('/:id')
  @SuccessMessage('Student updated successfully')
  async updateStudent(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CreateStudentDto,
  ): Promise<void> {
    await this.studentService.updateStudent(id, body);
    await this.invalidateCaches(id);
  }

  @Patch('/:id')
  @SuccessMessage('Student patched successfully')
  async patchStudent(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateStudentDto,
  ): Promise<void> {
    await this.studentService.patchStudent(id, body);
    await this.invalidateCaches(id);
  }

  @Delete('/:id')
  @SuccessMessage('Student deleted successfully')
  async deleteStudent(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.studentService.deleteStudent(id);
    await this.invalidateCaches(id);
  }
}
