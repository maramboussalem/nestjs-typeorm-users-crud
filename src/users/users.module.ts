import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity'
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [TypeOrmModule.forFeature([User])], //ce module va utiliser l’entité User avec TypeORM 
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService] //rend UsersService disponible pour d’autres modules.
})
export class UsersModule {}
