import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    private users = [
        {
            "id" : 1,
            "name" : "Raj",
            "email" : "raj@gmail.com",
            "role": "ADMIN"
        },
        {
            "id" : 2,
            "name" : "Abhilash",
            "email" : "abhi@gmail.com",
            "role": "ENGINEER"
        },
        {
            "id" : 3,
            "name" : "Raushan",
            "email" : "raushan@gmail.com",
            "role": "INTERN"
        },
        {
            "id" : 4,
            "name" : "Rishi",
            "email" : "rishi@gmail.com",
            "role": "ENGINEER"
        },
        {
            "id" : 5,
            "name" : "vikrant",
            "email" : "vik@gmail.com",
            "role": "INTERN"
        }
    ]

    findAll(role ?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if(role){
            const userList =  this.users.filter(user => {
                if(user.role === role){
                    return user
                }
            })
        console.log(userList)
        if(!userList.length) throw new HttpException("Role not found",HttpStatus.BAD_REQUEST)
        return userList
        }
        return this.users
    }

    findOne(id:Number){
        const user =  this.users.find(user => id === user.id)
        if(!user) throw new HttpException('User Not found',HttpStatus.BAD_REQUEST)
        return user
    }

    createUser(user: CreateUserDto){
        const highestId = this.users.sort((a,b) => b.id - a.id)[0].id
        const newUser = {
            id: highestId + 1,
            ...user
        }
        return newUser
    }

    updateUser(id:Number, userUpdate:UpdateUserDto){
        this.users = this.users.map(user => {
            if(user.id === id) {
                return {...user, ...userUpdate}
            }
            return user
        })
        return this.findOne(id)
    }

}
