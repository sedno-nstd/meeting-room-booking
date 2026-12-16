import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { RoomsService } from '../rooms/rooms.service';
import { User } from '../users/user.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingsRepo: Repository<Booking>,
    private readonly roomsService: RoomsService,
  ) {}

  private async ensureNoConflict(
    roomId: string,
    startTime: Date,
    endTime: Date,
    excludeBookingId?: string,
  ) {
    if (startTime >= endTime) {
      throw new BadRequestException('End time must be after start time');
    }

    const qb = this.bookingsRepo
      .createQueryBuilder('booking')
      .where('booking.roomId = :roomId', { roomId })
      .andWhere('booking.startTime < :endTime', { endTime })
      .andWhere('booking.endTime > :startTime', { startTime });

    if (excludeBookingId) {
      qb.andWhere('booking.id != :excludeBookingId', { excludeBookingId });
    }

    const conflict = await qb.getOne();
    if (conflict) {
      throw new ConflictException(
        'This room is already booked for the selected time slot',
      );
    }
  }

  private async findByIdOrFail(id: string) {
    const booking = await this.bookingsRepo.findOne({
      where: { id },
      relations: {
        creator: true,
        participants: true,
      },
    });
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  async create(user: User, dto: CreateBookingDto) {
    await this.roomsService.assertAdmin(dto.roomId, user.id);

    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);
    await this.ensureNoConflict(dto.roomId, startTime, endTime);

    const booking = this.bookingsRepo.create({
      roomId: dto.roomId,
      creatorId: user.id,
      description: dto.description.trim(),
      startTime,
      endTime,
      participants: [user],
    });

    const saved = await this.bookingsRepo.save(booking);
    return this.findByIdOrFail(saved.id);
  }

  async findByRoom(roomId: string, userId: string) {
    await this.roomsService.assertMember(roomId, userId);

    return this.bookingsRepo.find({
      where: { roomId },
      relations: {
        creator: true,
        participants: true,
      },
      order: { startTime: 'ASC' },
    });
  }

  async update(id: string, userId: string, dto: UpdateBookingDto) {
    const booking = await this.findByIdOrFail(id);
    await this.roomsService.assertAdmin(booking.roomId, userId);

    const startTime = dto.startTime
      ? new Date(dto.startTime)
      : booking.startTime;
    const endTime = dto.endTime ? new Date(dto.endTime) : booking.endTime;

    await this.ensureNoConflict(booking.roomId, startTime, endTime, booking.id);

    if (dto.description !== undefined) {
      booking.description = dto.description.trim();
    }
    booking.startTime = startTime;
    booking.endTime = endTime;

    await this.bookingsRepo.save(booking);
    return this.findByIdOrFail(booking.id);
  }

  async remove(id: string, userId: string) {
    const booking = await this.findByIdOrFail(id);
    await this.roomsService.assertAdmin(booking.roomId, userId);

    await this.bookingsRepo.delete(id);
    return { deleted: true };
  }

  async join(id: string, user: User) {
    const booking = await this.findByIdOrFail(id);
    await this.roomsService.assertMember(booking.roomId, user.id);

    const alreadyJoined = booking.participants.some((p) => p.id === user.id);
    if (!alreadyJoined) {
      booking.participants.push(user);
      await this.bookingsRepo.save(booking);
    }

    return this.findByIdOrFail(id);
  }

  async leave(id: string, userId: string) {
    const booking = await this.findByIdOrFail(id);
    await this.roomsService.assertMember(booking.roomId, userId);

    booking.participants = booking.participants.filter((p) => p.id !== userId);
    await this.bookingsRepo.save(booking);

    return this.findByIdOrFail(id);
  }
}
