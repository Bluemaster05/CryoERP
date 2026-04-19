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
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IngredientResponseDto } from './dto/ingredient-response.dto';

@Controller('ingredients')
export class IngredientsController {
  constructor(private readonly ingredientsService: IngredientsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ingredient' })
  @ApiResponse({ status: 201, description: 'The ingredient that has been successfully created.', type: IngredientResponseDto })
  create(@Body() createIngredientDto: CreateIngredientDto) {
    return this.ingredientsService.create(createIngredientDto);
  }
  @Public()
  @Get()
  @ApiOperation({ summary: 'Get a list of all ingredients' })
  @ApiResponse({ status: 200, description: 'List of ingredients', type: [IngredientResponseDto] })
  findAll(@Query() query: IngredientQueryDto) {
    return this.ingredientsService.findAll(query);
  }

  @Public()
  @Get('barcode/:code')
  @ApiOperation({ summary: 'Get an ingredient by its barcode' })
  @ApiResponse({ status: 200, description: 'The ingredient matching the barcode', type: IngredientResponseDto })
  findByBarcode(@Param('code') code: string) {
    return this.ingredientsService.findByBarcode(code);
  }

  @Public() //Should be i think...
  @Get(':id')
  @ApiOperation({ summary: 'Get an ingredient by its ID' })
  @ApiResponse({ status: 200, description: 'The ingredient with the specified ID', type: IngredientResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing ingredient' })
  @ApiResponse({ status: 200, description: 'The ingredient that has been successfully updated.', type: IngredientResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateIngredientDto: UpdateIngredientDto,
  ) {
    return this.ingredientsService.update(id, updateIngredientDto);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete an existing ingredient' })
  @ApiResponse({ status: 200, description: 'The ingredient that has been successfully deleted.', type: IngredientResponseDto })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ingredientsService.remove(id);
  }
}
