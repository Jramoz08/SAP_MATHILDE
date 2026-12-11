import { IsNotEmpty, IsString } from 'class-validator';

export class QuerySpaceList {
  @IsString()
  @IsNotEmpty()
  client: string;

  @IsString()
  @IsNotEmpty()
  portal: string;

  @IsString()
  @IsNotEmpty()
  environment: string;
}
