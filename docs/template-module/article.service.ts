import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticleBodyDto } from './dtos/request/create-article.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Article } from './article.schema';
import { Model, Types } from 'mongoose';
import { UpdateArticleBodyDto } from './dtos/request/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectModel(Article.name) private readonly articleModel: Model<Article>,
  ) {}

  async create(createArticleBodyDto: CreateArticleBodyDto): Promise<Article> {
    return this.articleModel.create(createArticleBodyDto);
  }

  async findOne(id: Types.ObjectId): Promise<Article> {
    const article = await this.articleModel.findById(id);
    if (!article) {
      throw new NotFoundException();
    }
    return article;
  }

  async update(
    id: Types.ObjectId,
    updateArticleDto: UpdateArticleBodyDto,
  ): Promise<Article> {
    const updated = await this.articleModel.findByIdAndUpdate(
      { _id: id },
      updateArticleDto,
      { new: true },
    );
    if (!updated) {
      throw new NotFoundException();
    }
    return updated;
  }

  async delete(id: Types.ObjectId): Promise<Article> {
    const deleted = await this.articleModel.findByIdAndDelete({ _id: id });
    if (!deleted) {
      throw new NotFoundException();
    }
    return deleted;
  }
}
