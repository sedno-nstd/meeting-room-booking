import { IsDateString, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateBookingDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  description?: string;

  @IsOptional()
  @IsDateString()
  startTime?: string;

  @IsOptional()
  @IsDateString()
  endTime?: string;
}
