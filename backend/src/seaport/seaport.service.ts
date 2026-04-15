import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SeaportService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.seaport.findMany();
  }

  findOne(id: number) {
    return this.prisma.seaport.findUnique({ where: { id } });
  }

  findByLocode(locode: string) {
    return this.prisma.seaport.findUnique({ where: { locode } });
  }
}
