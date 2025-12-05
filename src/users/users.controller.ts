import { Controller, Post, Get, Put, Delete, Body, Param,Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() createUserDto) {
    return await this.usersService.create(createUserDto);
  }

  @Get()
  async findAll() {
    return await this.usersService.findAll();
  }

  @Get('active')
  async findActive() {
    return await this.usersService.findActive();
  }

  @Get(':id')
  async findOneById(@Param('id') id) {
    return await this.usersService.findOneById(id);
  }

  @Get('findOneByEmail/:email')
  async findOneByEmail(@Param('email') email) {
    return await this.usersService.findOneByEmail(email);
  }

  @Put(':id')
  async update(@Param('id') id, @Body() updateUserDto) {
    return await this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id') id) {
     await this.usersService.remove(id);
  }

  @Patch('activate')
  async activate(@Body() body: { email: string; password: string }) {
    return await this.usersService.activateAccount(body.email, body.password);
  }
}
