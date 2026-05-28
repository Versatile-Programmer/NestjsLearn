import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Role } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { DatabaseService } from 'src/database/database.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
@Injectable()

export class EmployeesService {
  constructor(private readonly db:DatabaseService) {}
  async create(createEmployeeDto: CreateEmployeeDto) {
    return this.db.employee.create({
      data:createEmployeeDto
    });
  }

  async findAll(role?:Role) {
    
    if(role)
    return this.db.employee.findMany({
      where : {
        role,
      }
    })
    return this.db.employee.findMany()
    
  }

  async findOne(id: number) {
  const emp = await this.db.employee.findUnique({
    where : {
      id
    }
  });
  if(!emp) {
    throw new NotFoundException(`User id ${id} not found.`)
  }
  } 

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    try {
      const empUpdate = await this.db.employee.update({
      where : {
        id,
      },
      data: updateEmployeeDto
    })
    return empUpdate
    } catch (error) {
      console.log("Hello world error 2")
      if (error instanceof PrismaClientKnownRequestError) {
        console.log("Hello world error 1")
        if (error.code === 'P2025') {
          throw new NotFoundException(`Employee with ${id} does not exist.`)
        }
      }
    }
  }

  async remove(id: number) {
   try {
    const empDel = await this.db.employee.delete({
      where : {
        id
      }
    });
    return empDel
   } catch (error) {
    if(error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`User id ${id} not found.`)
      }
    }
   }
    
  }
}

