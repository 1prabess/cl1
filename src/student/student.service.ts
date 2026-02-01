import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Student } from './student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
    
  ) {}

  async getStudents(): Promise<Student[]> {
    console.log('Fetching from DB...');
    const students = await this.studentRepo.find({
      order: {
        id: 'ASC',
      },
    });

    return students;
  }

  async getStudent(id: number): Promise<Student> {
    console.log('Fetching from DB...');
    const student = await this.studentRepo.findOneBy({ id });

    if (!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }
    return student;
  }

  async createStudent(data: CreateStudentDto): Promise<Student> {
    const existingStudent = await this.studentRepo.findOneBy({ id: data.id });

    if (existingStudent) {
      throw new ConflictException(`Student with id ${data.id} already exists`);
    }
    const student = await this.studentRepo.create(data);
    await this.studentRepo.save(student);

    return student;
  }

  async updateStudent(id: number, data: CreateStudentDto): Promise<void> {
    const student = await this.studentRepo.findOneBy({ id });

    if (!student) {
      throw new NotFoundException(`Student with id ${data.id} doesn't exist`);
    }

    await this.studentRepo.update(id, data);
  }

  async patchStudent(id: number, data: UpdateStudentDto): Promise<void> {
    const student = await this.studentRepo.findOneBy({ id });

    if (!student) {
      throw new NotFoundException(`Student with id ${id} doesn't exist`);
    }

    await this.studentRepo.update(id, data);
  }

  async deleteStudent(id: number): Promise<void> {
    const student = await this.studentRepo.findOneBy({ id });

    if (!student) {
      throw new NotFoundException(`Student with id ${id} doesn't exist`);
    }

    await this.studentRepo.delete(id);
  }
}
