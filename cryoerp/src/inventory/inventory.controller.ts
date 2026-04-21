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
import { InventoryService } from './inventory.service';
import { CreateInventoryItemDto } from './dto/create-inventory.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory.dto';
import { QueryInventoryExpirationDto } from './dto/query-inventory-expiration.dto';
import { CurrentUser } from '../common/decorators/currentUser.decorator';
import { type JwtPayload } from '../common/types/JwtPayload.interface';
import { ApiBody, ApiCookieAuth, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { InventoryResponseDto } from './dto/inventory-response.dto';
import { InventorySummaryResponseDto } from './dto/inventory-summary-response.dto';
import { ErrorResponseDto } from '../common/dto/error-response.dto';

@ApiTags('Inventory')
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new item to the inventory' })
  @ApiCookieAuth('access_token')
  @ApiBody({ type: CreateInventoryItemDto, description: 'The data required to create a new inventory item' })
  @ApiResponse({ status: 201, description: 'The inventory item that has been successfully created.', type: InventoryResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Ingredient or location not found', type: ErrorResponseDto })
  create(@Body() createInventoryItemDto: CreateInventoryItemDto, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.create(createInventoryItemDto, user);
  }

  @Get()
  @ApiOperation({ summary: 'Get a list of all inventory items' })
  @ApiCookieAuth('access_token')
  @ApiResponse({ status: 200, description: 'List of inventory items', type: [InventoryResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  findAll(@CurrentUser() user: JwtPayload) {
    return this.inventoryService.findAll(user);
  }

  @Get('expiring')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a list of inventory items that are expiring soon' })
  @ApiQuery({ type: QueryInventoryExpirationDto, description: 'The number of days until the inventory items expire (default is 7 days)' })
  @ApiResponse({ status: 200, description: 'List of expiring inventory items', type: [InventoryResponseDto] })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  findExpiringSoon(@Query() query: QueryInventoryExpirationDto, @CurrentUser() user: JwtPayload) {
    const days = query.days ?? 7;  
    return this.inventoryService.findExpiringSoon(days, user);
  }

  @Get('summary')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a summary of the inventory, including total items and total quantity' })
  @ApiResponse({ status: 200, description: 'Summary of the inventory', type: [InventorySummaryResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  getSummary(@CurrentUser() user: JwtPayload) {
    return this.inventoryService.getSummary(user);
  }

  @Get(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a specific inventory item by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the inventory item to retrieve', type: Number })
  @ApiResponse({ status: 200, description: 'The inventory item with the specified ID', type: InventoryResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Inventory item not found', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.findOne(id, user);
  }

  @Patch(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Update an existing inventory item' })
  @ApiParam({ name: 'id', description: 'The ID of the inventory item to update', type: Number })
  @ApiBody({ type: UpdateInventoryItemDto, description: 'The data required to update an existing inventory item' })
  @ApiResponse({ status: 200, description: 'The inventory item that has been successfully updated.', type: InventoryResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Inventory item not found', type: ErrorResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateInventoryItemDto: UpdateInventoryItemDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.inventoryService.update(id, updateInventoryItemDto, user);
  }

  @Delete(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Remove an inventory item' })
  @ApiParam({ name: 'id', description: 'The ID of the inventory item to delete', type: Number })
  @ApiResponse({ status: 200, description: 'The inventory item that has been successfully removed.' })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Inventory item not found', type: ErrorResponseDto })
  @ApiResponse({ status: 409, description: 'Conflict', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.remove(id, user);
  }
}
