import { IsDateString, IsString, IsUUID, MinLength } from 'class-validator';

export class CreateBookingDto {
  @IsUUID()
  roomId: string;

  @IsString()
  @MinLength(2)
  description: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}
