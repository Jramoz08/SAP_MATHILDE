import { Controller, Get, Query } from '@nestjs/common';
import { SpacelistService } from './spacelist.service';
import { QuerySpaceList } from './dto/query-spacelist.dto';
import { ResponseSpaceList } from './dto/response-spacelist.dto';

@Controller('spacelist')
export class SpacelistController {
  constructor(private readonly spacelistService: SpacelistService) {}

  @Get()
  findAll(@Query() query: QuerySpaceList): Promise<ResponseSpaceList[]> {
    return this.spacelistService.findAll(query);
  }
}
