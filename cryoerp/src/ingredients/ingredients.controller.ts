import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { IngredientsService } from './ingredients.service';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
import { IngredientQueryDto } from './dto/query-ingredient.dto';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../user/role.enum';
import { Public } from '../common/decorators/public.decorator';
import { ApiBody, ApiCookieAuth, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { IngredientResponseDto } from './dto/ingredient-response.dto';
import { ErrorResponseDto } from '../common/dto/error-response.dto';

@ApiTags('Ingredients')
@Controller('ingredients')
export class IngredientsController {
  constructor(private readonly ingredientsService: IngredientsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ingredient' })
  @ApiCookieAuth('access_token')
  @ApiBody({ type: CreateIngredientDto, description: 'The data required to create a new ingredient' })
  @ApiResponse({ status: 201, description: 'The ingredient that has been successfully created.', type: IngredientResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  create(@Body() createIngredientDto: CreateIngredientDto) {
    return this.ingredientsService.create(createIngredientDto);
  }
  @Public()
  @Get()
  @ApiOperation({ summary: 'Get a list of all ingredients' })
  @ApiQuery({ name: 'name', description: 'Filter ingredients by name', required: false, type: String })
  @ApiResponse({ status: 200, description: 'List of ingredients', type: [IngredientResponseDto] })
  findAll(@Query() query: IngredientQueryDto) {
    return this.ingredientsService.findAll(query);
  }

  @Public()
  @Get('barcode/:code')
  @ApiOperation({ summary: 'Get an ingredient by its barcode' })
  @ApiParam({ name: 'code', description: 'The barcode of the ingredient to retrieve', type: String })
  @ApiResponse({ status: 200, description: 'The ingredient matching the barcode', type: IngredientResponseDto })
  @ApiResponse({ status: 404, description: 'Ingredient not found', type: ErrorResponseDto })
  findByBarcode(@Param('code') code: string) {
    return this.ingredientsService.findByBarcode(code);
  }

  @Public() //Should be i think...
  @Get(':id')
  @ApiOperation({ summary: 'Get an ingredient by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the ingredient to retrieve', type: Number })
  @ApiResponse({ status: 200, description: 'The ingredient with the specified ID', type: IngredientResponseDto })
  @ApiResponse({ status: 404, description: 'Ingredient not found', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing ingredient' })
  @ApiCookieAuth('access_token')
  @ApiBody({ type: UpdateIngredientDto, description: 'The data required to update an existing ingredient' })
  @ApiParam({ name: 'id', description: 'The ID of the ingredient to update', type: Number })
  @ApiResponse({ status: 200, description: 'The ingredient that has been successfully updated.', type: IngredientResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Ingredient not found', type: ErrorResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateIngredientDto: UpdateIngredientDto,
  ) {
    return this.ingredientsService.update(id, updateIngredientDto);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete an existing ingredient' })
  @ApiCookieAuth('access_token')
  @ApiParam({ name: 'id', description: 'The ID of the ingredient to delete', type: Number })
  @ApiResponse({ status: 200, description: 'The ingredient that has been successfully deleted.', type: IngredientResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 403, description: 'Forbidden', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Ingredient not found', type: ErrorResponseDto })
  @ApiResponse({ status: 409, description: 'Conflict', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientsService.remove(id);
  }
}
