import { Entity, BeforeInsert,ObjectIdColumn, ObjectId, Column } from 'typeorm';
import { IsEmail, IsNotEmpty } from 'class-validator';
import { Logger } from '@nestjs/common';

@Entity('users')
export class User {

  private logger = new Logger(User.name);

  @BeforeInsert()
  logBeforeInsert() {
    this.logger.log(`Utilisateur avec email ${this.email} va être inséré`);
  }

  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @Column()
  @IsNotEmpty()
  password: string;

  @Column({ default: false })
  active: boolean = false;
  
}
