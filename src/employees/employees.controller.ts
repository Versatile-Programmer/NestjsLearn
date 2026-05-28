import { Controller, Get, Post, Body, Patch, Param, Delete, Query, BadRequestException, ValidationPipe} from '@nestjs/common';
import { EmployeesService } from './employees.service';
import {Role} from '@prisma/client';

import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';


@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  create(@Body(new ValidationPipe()) createEmployeeDto: CreateEmployeeDto) {
    return this.employeesService.create(createEmployeeDto);
  }

  @Get()
  findAll(@Query('role')role?:Role) {
    if(role && !Object.values(Role).includes(role)){
      throw new BadRequestException(`Invalid Role.`,{
        
        description: `role must include ${Object.values(Role).join(", ")}`
      })
    }
    return this.employeesService.findAll(role);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(new ValidationPipe()) updateEmployeeDto: UpdateEmployeeDto) {
    return this.employeesService.update(+id, updateEmployeeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeesService.remove(+id);
  }
}

