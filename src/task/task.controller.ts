import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { AuthGuard } from '../auth/auth.guard';
import { CreateTaskBodyDto } from './dtos/request/create-task.dto';
import { UpdateTaskBodyDto } from './dtos/request/update-task.dto';
import { TaskParamsDto } from './dtos/request/task-params.dto';
import { TaskQueryDto } from './dtos/request/task-query.dto';
import { Types } from 'mongoose';

@Controller('tasks')
@UseGuards(AuthGuard)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskBodyDto, @Request() req) {
    const ownerId = new Types.ObjectId(req.user.sub);
    return this.taskService.create(createTaskDto, ownerId);
  }

  @Get()
  findAll(@Query() query: TaskQueryDto, @Request() req) {
    const ownerId = new Types.ObjectId(req.user.sub);
    return this.taskService.findAllByOwner(ownerId, query);
  }

  @Get(':id')
  findOne(@Param() params: TaskParamsDto, @Request() req) {
    const ownerId = new Types.ObjectId(req.user.sub);
    return this.taskService.findOne(params.id, ownerId);
  }

  @Put(':id')
  update(
    @Param() params: TaskParamsDto,
    @Body() updateTaskDto: UpdateTaskBodyDto,
    @Request() req,
  ) {
    const ownerId = new Types.ObjectId(req.user.sub);
    return this.taskService.update(params.id, updateTaskDto, ownerId);
  }

  @Delete(':id')
  delete(@Param() params: TaskParamsDto, @Request() req) {
    const ownerId = new Types.ObjectId(req.user.sub);
    return this.taskService.delete(params.id, ownerId);
  }
}
