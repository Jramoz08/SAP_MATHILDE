export class PlacementDto {
  state: number;
  code: number;
}

export class ResponseSpaceList {
  id: string;
  defaultPlacement: number;
  placements: PlacementDto[];
}
