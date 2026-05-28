import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsEmail()
    username!: string;

    @IsEnum(['INTERN' , 'ENGINEER' , 'ADMIN'],{message: "valid role required."})
    role!: 'INTERN' | 'ENGINEER' | 'ADMIN'

}