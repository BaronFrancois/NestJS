import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ArticleService } from './article.service';
import { CreateArticleBodyDto } from './dtos/request/create-article.dto';
import {
  UpdateArticleBodyDto,
  UpdateArticleParamsDto,
} from './dtos/request/update-article.dto';
import { DeleteArticleParamsDto } from './dtos/request/delete-article.dto';
import { ZodSerializerDto } from 'nestjs-zod';
import { ArticleResponseDto } from './dtos/response/article.response.dto';
import { ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';

@Controller('article')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ZodSerializerDto(ArticleResponseDto)
  @ApiCreatedResponse({ type: ArticleResponseDto })
  create(@Body() body: CreateArticleBodyDto) {
    return this.articleService.create(body);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ZodSerializerDto(ArticleResponseDto)
  @ApiOkResponse({ type: ArticleResponseDto })
  findOne(@Param() params: UpdateArticleParamsDto) {
    return this.articleService.findOne(params.id);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ZodSerializerDto(ArticleResponseDto)
  @ApiOkResponse({ type: ArticleResponseDto })
  update(
    @Body() updateArticleBodyDto: UpdateArticleBodyDto,
    @Param() updateArticleParamsDto: UpdateArticleParamsDto,
  ) {
    return this.articleService.update(
      updateArticleParamsDto.id,
      updateArticleBodyDto,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param() params: DeleteArticleParamsDto) {
    return this.articleService.delete(params.id);
  }
}
