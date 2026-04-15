import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SeaportService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.seaport.findMany();
  }
}
