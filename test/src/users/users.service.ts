import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
  ) { }

  async create(email: string, pass: string): Promise<User> {
    const existing = await this.userModel.findOne({ email }).exec();
    if (existing) {
      throw new ConflictException('This email is already registered');
    }
    const hashedPassword = await bcrypt.hash(pass, 12);

    const newUser = new this.userModel({
      email,
      password: hashedPassword,
      quizResults: null,
    });

    return newUser.save();
  }

  async findOne(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async updateQuiz(userEmail: string, quizData: any): Promise<User> {
    const updatedUser = await this.userModel.findOneAndUpdate(
      { email: userEmail },
      { quizResults: quizData },
      { new: true }
    ).exec();

    if (!updatedUser) {
      throw new NotFoundException('User not found');
    }
    return updatedUser;
  }
}