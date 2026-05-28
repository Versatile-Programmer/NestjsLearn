import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, ValidationPipe} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService:UsersService) {}
   @Get() // GET /users
   findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN'){
    return this.usersService.findAll(role)
   }

   @Get(':id')
   findOne(@Param('id',ParseIntPipe) id:number) {
    return this.usersService.findOne(id)
   }
   @Post()
   createUser(@Body(new ValidationPipe()) user: CreateUserDto){
        return this.usersService.createUser(user)
   }
   @Patch(':id')
   updateUser(@Param('id',ParseIntPipe) id:number, @Body(ValidationPipe) userUpdate: UpdateUserDto){
    return this.usersService.updateUser(id,userUpdate)
   }
}
