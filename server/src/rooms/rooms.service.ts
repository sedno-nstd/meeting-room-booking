import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './entities/room.entity';
import { RoomMember, RoomRole } from './entities/room-member.entity';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private readonly roomsRepo: Repository<Room>,
    @InjectRepository(RoomMember)
    private readonly membersRepo: Repository<RoomMember>,
    private readonly usersService: UsersService,
  ) {}

  async assertMember(roomId: string, userId: string): Promise<RoomMember> {
    const room = await this.roomsRepo.findOne({ where: { id: roomId } });
    if (!room) {
      throw new NotFoundException('Room not found');
    }

    const membership = await this.membersRepo.findOne({
      where: { roomId, userId },
    });
    if (!membership) {
      throw new ForbiddenException('You do not have access to this room');
    }

    return membership;
  }

  async assertAdmin(roomId: string, userId: string): Promise<RoomMember> {
    const membership = await this.assertMember(roomId, userId);
    if (membership.role !== RoomRole.ADMIN) {
      throw new ForbiddenException('Only room admins can perform this action');
    }
    return membership;
  }

  async create(userId: string, dto: CreateRoomDto) {
    const room = this.roomsRepo.create({
      name: dto.name.trim(),
      description: dto.description?.trim() || '',
    });
    const savedRoom = await this.roomsRepo.save(room);

    const adminMember = this.membersRepo.create({
      roomId: savedRoom.id,
      userId,
      role: RoomRole.ADMIN,
    });
    await this.membersRepo.save(adminMember);

    return this.findOne(savedRoom.id, userId);
  }

  async findAllForUser(userId: string) {
    const memberships = await this.membersRepo.find({
      where: { userId },
      relations: {
        room: {
          members: {
            user: true,
          },
        },
      },
      order: { room: { createdAt: 'DESC' } },
    });

    return memberships.map((m) => ({
      ...m.room,
      myRole: m.role,
    }));
  }

  async findOne(roomId: string, userId: string) {
    const membership = await this.assertMember(roomId, userId);

    const room = await this.roomsRepo.findOne({
      where: { id: roomId },
      relations: {
        members: {
          user: true,
        },
      },
    });

    return {
      ...room,
      myRole: membership.role,
    };
  }

  async update(roomId: string, userId: string, dto: UpdateRoomDto) {
    await this.assertAdmin(roomId, userId);

    const room = await this.roomsRepo.findOneByOrFail({ id: roomId });
    if (dto.name !== undefined) room.name = dto.name.trim();
    if (dto.description !== undefined)
      room.description = dto.description.trim();

    await this.roomsRepo.save(room);
    return this.findOne(roomId, userId);
  }

  async remove(roomId: string, userId: string) {
    await this.assertAdmin(roomId, userId);
    await this.roomsRepo.delete(roomId);
    return { deleted: true };
  }

  async addMember(roomId: string, userId: string, dto: AddMemberDto) {
    await this.assertAdmin(roomId, userId);

    const targetUser = await this.usersService.findByEmail(dto.email);
    if (!targetUser) {
      throw new NotFoundException('User with this email does not exist');
    }

    const existing = await this.membersRepo.findOne({
      where: { roomId, userId: targetUser.id },
    });
    if (existing) {
      throw new ConflictException('User is already a member of this room');
    }

    const member = this.membersRepo.create({
      roomId,
      userId: targetUser.id,
      role: dto.role,
    });
    await this.membersRepo.save(member);

    return this.findOne(roomId, userId);
  }

  async removeMember(roomId: string, userId: string, memberUserId: string) {
    await this.assertAdmin(roomId, userId);

    if (userId === memberUserId) {
      throw new BadRequestException('You cannot remove yourself from the room');
    }

    const target = await this.membersRepo.findOne({
      where: { roomId, userId: memberUserId },
    });
    if (!target) {
      throw new NotFoundException('Member not found in this room');
    }

    await this.membersRepo.delete(target.id);
    return this.findOne(roomId, userId);
  }
}
