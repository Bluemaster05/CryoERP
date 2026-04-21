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
import { ApiBody, ApiCookieAuth, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LocationResponseDto } from './dto/location-response.dto';
import { ErrorResponseDto } from '../common/dto/error-response.dto';

@ApiTags('Locations')
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Create a new location' })
  @ApiBody({ type: CreateLocationDto, description: 'The data required to create a new location' })
  @ApiResponse({ status: 201, description: 'The location that has been successfully created.', type: LocationResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Location not found', type: ErrorResponseDto })
  create(@Body() createLocationDto: CreateLocationDto, @CurrentUser() user: JwtPayload) {
    return this.locationsService.create(createLocationDto, user);
  }

  @Get()
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a list of all locations' })
  @ApiQuery({ type: LocationQueryDto, description: 'The query parameters to filter the locations' })
  @ApiResponse({ status: 200, description: 'List of locations', type: [LocationResponseDto] })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  findAll(@Query() query: LocationQueryDto, @CurrentUser() user: JwtPayload) {
    return this.locationsService.findAll(query, user);
  }

  @Get(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Get a location by its ID' })
  @ApiParam({ name: 'id', description: 'The ID of the location to retrieve', type: Number })
  @ApiResponse({ status: 200, description: 'The location with the specified ID', type: LocationResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Location not found', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.locationsService.findOne(id, user);
  }

  @Patch(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Update an existing location' })
  @ApiParam({ name: 'id', description: 'The ID of the location to update', type: Number })
  @ApiBody({ type: UpdateLocationDto, description: 'The data required to update an existing location' })
  @ApiResponse({ status: 200, description: 'The location that has been successfully updated.', type: LocationResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Location not found', type: ErrorResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLocationDto: UpdateLocationDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.locationsService.update(id, updateLocationDto, user);
  }

  @Delete(':id')
  @ApiCookieAuth('access_token')
  @ApiOperation({ summary: 'Delete an existing location' })
  @ApiParam({ name: 'id', description: 'The ID of the location to delete', type: Number })
  @ApiResponse({ status: 200, description: 'The location that has been successfully deleted.', type: LocationResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
  @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
  @ApiResponse({ status: 404, description: 'Location not found', type: ErrorResponseDto })
  @ApiResponse({ status: 409, description: 'Conflict', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: JwtPayload) {
    return this.locationsService.remove(id, user);
  }
}
