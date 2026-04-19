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
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { LocationQueryDto } from './dto/query-location.dto';
import { CurrentUser } from '../common/decorators/currentUser.decorator';
import { type JwtPayload } from '../common/types/JwtPayload.interface';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LocationResponseDto } from './dto/location-response.dto';

@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new location' })
  @ApiResponse({ status: 201, description: 'The location that has been successfully created.', type: LocationResponseDto })
  create(@Body() createLocationDto: CreateLocationDto, @CurrentUser() user: JwtPayload) {
    return this.locationsService.create(createLocationDto, user);
  }

  @Get()
  @ApiOperation({ summary: 'Get a list of all locations' })
  @ApiResponse({ status: 200, description: 'List of locations', type: [LocationResponseDto] })
  findAll(@Query() query: LocationQueryDto, @CurrentUser() user: JwtPayload) {
    return this.locationsService.findAll(query, user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a location by its ID' })
  @ApiResponse({ status: 200, description: 'The location with the specified ID', type: LocationResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.locationsService.findOne(id, user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing location' })
  @ApiResponse({ status: 200, description: 'The location that has been successfully updated.', type: LocationResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLocationDto: UpdateLocationDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.locationsService.update(id, updateLocationDto, user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an existing location' })
  @ApiResponse({ status: 200, description: 'The location that has been successfully deleted.', type: LocationResponseDto })
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.locationsService.remove(id, user);
  }
}
