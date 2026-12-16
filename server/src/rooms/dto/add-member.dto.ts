import { IsEmail, IsEnum } from 'class-validator';
import { RoomRole } from '../entities/room-member.entity';

export class AddMemberDto {
  @IsEmail()
  email: string;

  @IsEnum(RoomRole)
  role: RoomRole;
}
