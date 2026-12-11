import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { ResponseSpaceList } from './dto/response-spacelist.dto';
import { QuerySpaceList } from './dto/query-spacelist.dto';

@Injectable()
export class SpacelistService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QuerySpaceList): Promise<ResponseSpaceList[]> {
    const spaces = await this.prisma.space.findMany({
      where: {
        client: {
          name: query.client,
        },
        portal: {
          name: query.portal,
        },
        environment: {
          name: query.environment,
        },
      },
      include: {
        placements: true,
      },
    });

    return spaces.map((space) => ({
      id: space.divId,
      defaultPlacement: space.defaultPlacement,
      placements: space.placements.map((placement) => ({
        state: placement.stateId,
        code: placement.code,
      })),
    }));
  }
}
