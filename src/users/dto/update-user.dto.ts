import { IsEmail, MinLength } from 'class-validator';

export class UpdateUserDto  {

 @IsEmail()
 email: string;

 @MinLength(6)
 password: string;

}
