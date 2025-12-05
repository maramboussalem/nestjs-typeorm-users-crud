import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ObjectId } from 'mongodb';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {
  
  constructor( @InjectRepository(User) private readonly userRepository: Repository<User>) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create({
      email: createUserDto.email,
      password: createUserDto.password,
      active: false,
    });

    return await this.userRepository.save(user);
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findOneById(id: string) {
  return await this.userRepository.findOneBy({ _id: new ObjectId(id) });
  }

  async findOneByEmail(email: string) {
    return await this.userRepository.findOneBy({ email });
  }
 
  async findActive() {
   return await this.userRepository.find({ where: { active: true } });
  }

  async update(id: string, updateUserDto: Partial<UpdateUserDto>) {
    const user = await this.findOneById(id);
    if (!user) {
        return null;
    }

    Object.assign(user, updateUserDto);
     await this.userRepository.save(user);
     return user;
  }

  async remove(id: string) {
    await this.userRepository.delete(id);
  }

  async activateAccount(email: string, password: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (user && user.password === password) {
      user.active = true;
      await this.userRepository.save(user);
      return user;
    }
    throw new NotFoundException('Invalid credentials');
  }
}
