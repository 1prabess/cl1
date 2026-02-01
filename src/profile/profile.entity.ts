import { Student } from 'src/student/student.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'text',
  })
  bio: string;

  @Column({
    type: 'text',
  })
  avatarUrl: string;

  @Column({
    type: 'timestamp',
  })
  dateOfBirth: Date;

  @OneToOne(() => Student, (student) => student.profile, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  student: Student;
}
