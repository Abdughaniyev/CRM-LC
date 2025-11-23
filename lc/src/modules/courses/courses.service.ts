import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { ILike, Repository } from 'typeorm';
import { ResData } from 'src/common/response-data/ResData';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { User } from '../users/entities/user.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course) private readonly courseRepository: Repository<Course>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) { }

  async create(createCourseDto: CreateCourseDto): Promise<ResData<Course>> {
    createCourseDto.courseName = createCourseDto.courseName.trim()
    const isCourseExist = await this.courseRepository.findOne({ where: { courseName: ILike(createCourseDto.courseName) } })
    if (isCourseExist) throw new ConflictException('Course already exists!')

    const teacher = await this.userRepository.findOne({ where: { id: createCourseDto.teacherId } });
    if (!teacher || teacher.roleEnum !== RoleEnum.TEACHER) {
      throw new BadRequestException('Invalid teacher ID');
    }

    const course = this.courseRepository.create(createCourseDto)
    const savedCourse = await this.courseRepository.save(course)
    return new ResData('Course has been created successfully!', 200, savedCourse)
  }

  async findAll(): Promise<ResData<Course[]>> {
    const courses = await this.courseRepository.find({
      relations: ['groups', 'groups.course', 'groups.teacher'],
      order: { createdAt: 'DESC' }
    })
    if (courses.length === 0) {
      return new ResData('No courses found!', 200, [])
    }

    return new ResData('All courses found!', 200, courses)

  }

  async findOne(id: string): Promise<ResData<Course>> {
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: ['groups', 'groups.course', 'groups.teacher'],
      order: { createdAt: 'DESC' }
    })
    if (!course) throw new NotFoundException('No course found!')
    return new ResData('Course has been found successfully!', 200, course)
  }


  async update(id: string, updateCourseDto: UpdateCourseDto): Promise<ResData<Course>> {
    const course = await this.courseRepository.findOne({ where: { id } })
    if (!course) throw new NotFoundException('No course found!')

    const { courseName, description, price, durationMonths } = updateCourseDto;
    Object.assign(course, {
      courseName: courseName?.trim(),
      description: description?.trim(),
      price,
      durationMonths,
    })

    await this.courseRepository.save(course)

    const updatedCourse = await this.courseRepository.findOne({
      where: { id },
      relations: ['groups', 'groups.course', 'groups.teacher'],
      order: { createdAt: 'DESC' }
    })
    if (!updatedCourse) throw new NotFoundException('No updates found!')
    return new ResData('Course has been updated successfully!', 200, updatedCourse)
  }

  async remove(id: string, relations: string[] = []): Promise<ResData<null>> {
    const course = await this.courseRepository.findOne({ where: { id }, relations })

    if (!course) throw new NotFoundException('No course found!')

    if (course.groups && course.groups.length > 0) {
      throw new BadRequestException('This course cannot be deleted because it is linked to existing groups.');
    }
    
    await this.courseRepository.delete(id)
    return new ResData('Course has been deleted successfully!', 200, null)
  }


}
