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

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  create(@Body() createInventoryItemDto: CreateInventoryItemDto, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.create(createInventoryItemDto, user);
  }

  @Get()
  findAll(@CurrentUser() user: JwtPayload) {
    return this.inventoryService.findAll(user);
  }

  @Get('expiring')
  findExpiringSoon(@Query() query: QueryInventoryExpirationDto, @CurrentUser() user: JwtPayload) {
    const days = query.days ?? 7;
    return this.inventoryService.findExpiringSoon(days, user);
  }

  @Get('summary')
  getSummary(@CurrentUser() user: JwtPayload) {
    return this.inventoryService.getSummary(user);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.findOne(id, user);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateInventoryItemDto: UpdateInventoryItemDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.inventoryService.update(id, updateInventoryItemDto, user);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.inventoryService.remove(id, user);
  }
}
