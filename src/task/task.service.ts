import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task } from './task.schema';
import { CreateTaskBodyDto } from './dtos/request/create-task.dto';
import { UpdateTaskBodyDto } from './dtos/request/update-task.dto';
import { TaskQueryDto } from './dtos/request/task-query.dto';

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<Task>,
  ) {}

  async create(
    createTaskDto: CreateTaskBodyDto,
    ownerId: Types.ObjectId,
  ): Promise<Task> {
    return this.taskModel.create({
      ...createTaskDto,
      owner: ownerId,
    });
  }

  async findAllByOwner(
    ownerId: Types.ObjectId,
    query: TaskQueryDto,
  ): Promise<PaginatedResult<Task>> {
    const { page, limit, status } = query;
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = { owner: ownerId };
    if (status) {
      filter.status = status;
    }

    const [data, total] = await Promise.all([
      this.taskModel.find(filter).skip(skip).limit(limit).exec(),
      this.taskModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: Types.ObjectId, ownerId: Types.ObjectId): Promise<Task> {
    const task = await this.taskModel.findById(id);

    if (!task) {
      throw new NotFoundException('Task non trouvée');
    }

    if (task.owner.toString() !== ownerId.toString()) {
      throw new ForbiddenException('Accès non autorisé à cette task');
    }

    return task;
  }

  async update(
    id: Types.ObjectId,
    updateTaskDto: UpdateTaskBodyDto,
    ownerId: Types.ObjectId,
  ): Promise<Task> {
    await this.findOne(id, ownerId);
    const updatedTask = await this.taskModel.findByIdAndUpdate(
      id,
      updateTaskDto,
      { new: true },
    );
    return updatedTask!;
  }

  async delete(id: Types.ObjectId, ownerId: Types.ObjectId): Promise<Task> {
    await this.findOne(id, ownerId);
    const deletedTask = await this.taskModel.findByIdAndDelete(id);
    return deletedTask!;
  }
}
